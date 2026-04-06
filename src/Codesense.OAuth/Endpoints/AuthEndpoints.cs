using System.Security.Claims;
using Codesense.OAuth.Configuration;
using Codesense.OAuth.Hooks;
using Codesense.OAuth.Models;
using Codesense.OAuth.Providers;
using Codesense.OAuth.Services;
using Codesense.OAuth.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Codesense.OAuth.Endpoints;

public static class AuthEndpoints
{
    public static IEndpointRouteBuilder MapOAuthRoutes(
        this IEndpointRouteBuilder app,
        string prefix = "api/v1/auth")
    {
        var group = app.MapGroup(prefix);

        // GET /login?provider=google|microsoft|github
        group.MapGet("login", (
            string provider,
            IEnumerable<IOAuthProvider> providers,
            IAuthService auth,
            IOptions<OAuthOptions> options,
            HttpRequest request) =>
        {
            var oauthProvider = GetProvider(providers, provider);
            if (oauthProvider is null)
                return Results.BadRequest(new { message = $"Unknown provider '{provider}'." });

            var state = auth.CreateStateToken(provider);
            var callbackUri = BuildCallbackUri(options.Value, request);
            return Results.Redirect(oauthProvider.BuildAuthorizationUrl(callbackUri, state));
        });

        // GET /callback?code=...&state=...
        group.MapGet("callback", async (
            string code,
            string state,
            IEnumerable<IOAuthProvider> providers,
            IAuthService auth,
            IUserStore users,
            ISessionStore sessions,
            IAuthStateStore authStates,
            IAuthHooks hooks,
            IOptions<OAuthOptions> options,
            HttpRequest request) =>
        {
            StateTokenPayload payload;
            try { payload = auth.ValidateStateToken(state); }
            catch (InvalidOperationException ex)
            {
                return Results.BadRequest(new { message = ex.Message });
            }

            var oauthProvider = GetProvider(providers, payload.Provider);
            if (oauthProvider is null)
                return Results.BadRequest(new { message = $"Unknown provider '{payload.Provider}' in state token." });

            OAuthUserInfo userInfo;
            try { userInfo = await oauthProvider.ExchangeCodeAsync(code, BuildCallbackUri(options.Value, request)); }
            catch (InvalidOperationException ex)
            {
                return Results.BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return Results.Problem(detail: ex.Message, statusCode: 502, title: "OAuth exchange failed.");
            }

            var (user, isNew) = await UpsertUserAsync(users, userInfo, payload.Provider);
            await hooks.OnSignedInAsync(user, isNew);

            var refreshToken = auth.CreateRefreshToken();
            await sessions.CreateAsync(user.UserId, refreshToken);

            var frontendBase = BuildFrontendBase(options.Value, request);

            // Extension flow: write tokens to AuthState, redirect to /ext-connected
            if (payload.ExtState is not null)
            {
                await authStates.CompleteAsync(payload.ExtState, user.UserId, refreshToken);
                return Results.Redirect($"{frontendBase}/#/ext-connected?state={Uri.EscapeDataString(payload.ExtState)}");
            }

            // Web flow: one-time nonce exchange — tokens are never placed in the browser URL.
            // The nonce is stored in AuthState (10-minute TTL) and consumed by GET /auth/exchange.
            var nonce = auth.CreateRefreshToken();
            await authStates.CreateAsync(nonce);
            await authStates.CompleteAsync(nonce, user.UserId, refreshToken);
            return Results.Redirect($"{frontendBase}/#/auth/callback?nonce={Uri.EscapeDataString(nonce)}");
        });

        // POST /refresh
        group.MapPost("refresh", async (
            RefreshRequest body,
            ISessionStore sessions,
            IUserStore users,
            IAuthService auth) =>
        {
            var session = await sessions.GetAsync(body.RefreshToken);
            if (session is null)
                return Results.Unauthorized();

            if (DateTimeOffset.Parse(session.ExpiresAt) < DateTimeOffset.UtcNow)
            {
                await sessions.DeleteAsync(body.RefreshToken);
                return Results.Unauthorized();
            }

            var user = await users.GetAsync(session.UserId);
            if (user is null)
                return Results.Unauthorized();

            await sessions.DeleteAsync(body.RefreshToken);
            var newRefreshToken = auth.CreateRefreshToken();
            await sessions.CreateAsync(user.UserId, newRefreshToken);

            return Results.Ok(new
            {
                accessToken = auth.IssueAccessToken(user),
                refreshToken = newRefreshToken
            });
        });

        // POST /logout
        group.MapPost("logout", async (
            LogoutRequest body,
            ISessionStore sessions) =>
        {
            await sessions.DeleteAsync(body.RefreshToken);
            return Results.NoContent();
        });

        // Extension flow endpoints — only registered when Extension flow is enabled
        group.MapGet("ext-connect", async (
            string provider,
            string state,
            IEnumerable<IOAuthProvider> providers,
            IAuthService auth,
            IAuthStateStore authStates,
            IOptions<OAuthOptions> options,
            HttpRequest request) =>
        {
            if (string.IsNullOrWhiteSpace(state))
                return Results.BadRequest(new { message = "state is required." });

            var oauthProvider = GetProvider(providers, provider);
            if (oauthProvider is null)
                return Results.BadRequest(new { message = $"Unknown provider '{provider}'." });

            await authStates.CreateAsync(state);
            var internalState = auth.CreateStateToken(provider, extState: state);
            var callbackUri = BuildCallbackUri(options.Value, request);
            return Results.Redirect(oauthProvider.BuildAuthorizationUrl(callbackUri, internalState));
        });

        group.MapGet("exchange", async (
            string state,
            IAuthStateStore authStates,
            IUserStore users,
            IAuthService auth) =>
        {
            var authState = await authStates.GetAsync(state);
            if (authState is null)
                return Results.NotFound(new { message = "State token not found or expired." });

            if (authState.UserId is null || authState.RefreshToken is null)
                return Results.Accepted(value: new { message = "Pending — OAuth not yet complete." });

            var user = await users.GetAsync(authState.UserId);
            if (user is null)
                return Results.Problem(statusCode: 500, title: "User not found after OAuth.");

            var accessToken = auth.IssueAccessToken(user);
            var refreshToken = authState.RefreshToken;
            await authStates.DeleteAsync(state);

            return Results.Ok(new { accessToken, refreshToken });
        });

        return app;
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private static IOAuthProvider? GetProvider(IEnumerable<IOAuthProvider> providers, string name) =>
        providers.FirstOrDefault(p => p.Name.Equals(name, StringComparison.OrdinalIgnoreCase));

    private static string BuildCallbackUri(OAuthOptions options, HttpRequest request)
    {
        var baseUrl = string.IsNullOrEmpty(options.CallbackBaseUrl)
            ? $"{request.Scheme}://{request.Host}"
            : options.CallbackBaseUrl;
        return $"{baseUrl}/api/v1/auth/callback";
    }

    private static string BuildFrontendBase(OAuthOptions options, HttpRequest request)
    {
        if (!string.IsNullOrEmpty(options.FrontendUrl)) return options.FrontendUrl;
        if (!string.IsNullOrEmpty(options.CallbackBaseUrl)) return options.CallbackBaseUrl;
        return $"{request.Scheme}://{request.Host}";
    }

    private static async Task<(User user, bool isNew)> UpsertUserAsync(
        IUserStore users, OAuthUserInfo info, string provider)
    {
        var user = await users.GetByEmailAsync(info.Email);

        if (user is null)
        {
            user = new User
            {
                UserId = Guid.NewGuid().ToString("N"),
                Email = info.Email,
                DisplayName = info.DisplayName,
                Providers = [provider],
                CreatedAt = DateTimeOffset.UtcNow.ToString("O"),
                LastLoginAt = DateTimeOffset.UtcNow.ToString("O")
            };
            await users.SaveAsync(user);
            return (user, true);
        }

        if (!user.Providers.Contains(provider, StringComparer.OrdinalIgnoreCase))
            user.Providers.Add(provider);

        user.LastLoginAt = DateTimeOffset.UtcNow.ToString("O");
        await users.SaveAsync(user);
        return (user, false);
    }
}

public record RefreshRequest(string RefreshToken);
public record LogoutRequest(string RefreshToken);
