using System.Security.Claims;
using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Hooks;
using Codesense.AuthKit.Models;
using Codesense.AuthKit.Providers;
using Codesense.AuthKit.Services;
using Codesense.AuthKit.Storage;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using RefreshRequest = Codesense.AuthKit.Models.RefreshRequest;
using LogoutRequest = Codesense.AuthKit.Models.LogoutRequest;

namespace Codesense.AuthKit.Endpoints;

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
            if (string.IsNullOrWhiteSpace(provider))
                return Results.BadRequest(new { message = "provider is required." });

            var oauthProvider = GetProvider(providers, provider);
            if (oauthProvider is null)
                return Results.BadRequest(new { message = $"Unknown provider '{provider}'." });

            var state = auth.CreateStateToken(provider);
            var callbackUri = BuildCallbackUri(options.Value, request, prefix);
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
            HttpRequest request,
            ILogger<AuthService> logger) =>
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
            try { userInfo = await oauthProvider.ExchangeCodeAsync(code, BuildCallbackUri(options.Value, request, prefix)); }
            catch (InvalidOperationException ex)
            {
                return Results.BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "OAuth provider error during code exchange for provider {Provider}", payload.Provider);
                return Results.Problem(detail: "An upstream error occurred.", statusCode: 502, title: "OAuth exchange failed.");
            }

            var (user, isNew) = await UpsertUserAsync(users, userInfo, payload.Provider);
            await hooks.OnSignedInAsync(user, isNew);

            var refreshToken = auth.CreateRefreshToken();
            await sessions.CreateAsync(user.UserId, refreshToken, payload.Provider);

            var frontendBase = BuildFrontendBase(options.Value, request);

            var useHash = options.Value.UseHashCallback;

            // Extension flow: write tokens to AuthState, redirect to /ext-connected
            if (payload.ExtState is not null)
            {
                await authStates.CompleteAsync(payload.ExtState, user.UserId, refreshToken);
                var extPath = useHash ? $"/#/ext-connected?state=" : $"/ext-connected?state=";
                return Results.Redirect($"{frontendBase}{extPath}{Uri.EscapeDataString(payload.ExtState)}");
            }

            // Web flow: one-time nonce exchange — tokens are never placed in the browser URL.
            // The nonce is stored in AuthState (10-minute TTL) and consumed by GET /auth/exchange.
            var nonce = auth.CreateRefreshToken();
            await authStates.CreateAsync(nonce);
            await authStates.CompleteAsync(nonce, user.UserId, refreshToken);
            var callbackPath = useHash ? "/#/auth/callback?nonce=" : "/auth/callback?nonce=";
            return Results.Redirect($"{frontendBase}{callbackPath}{Uri.EscapeDataString(nonce)}");
        });

        // POST /refresh
        group.MapPost("refresh", async (
            RefreshRequest body,
            ISessionStore sessions,
            IUserStore users,
            IAuthService auth,
            IOptions<OAuthOptions> options,
            HttpContext context) =>
        {
            var opts = options.Value;
            var incomingToken = opts.UseRefreshCookies
                ? context.Request.Cookies[opts.RefreshCookieName]
                : body.RefreshToken;

            if (string.IsNullOrEmpty(incomingToken))
                return Results.Unauthorized();

            var session = await sessions.GetAsync(incomingToken);
            if (session is null)
                return Results.Unauthorized();

            // Note: DynamoDB TTL eviction may have up to ~48h lag; we enforce expiry at the application level
            // to ensure immediate revocation. InMemory store is redundant but harmless.
            if (!DateTimeOffset.TryParse(session.ExpiresAt, out var expiresAt) || expiresAt < DateTimeOffset.UtcNow)
            {
                await sessions.DeleteAsync(incomingToken);
                return Results.Unauthorized();
            }

            var user = await users.GetAsync(session.UserId);
            if (user is null)
                return Results.Unauthorized();

            // Note: Refresh token rotation uses a sliding expiry window (not absolute).
            // When a token is refreshed, a new session is created with a fresh expiry time.
            // This means repeatedly calling /refresh effectively extends the session lifetime indefinitely.
            // If absolute expiry is desired, the consuming application should apply its own time limit
            // (e.g., force full re-authentication after N days regardless of refresh activity).
            await sessions.DeleteAsync(incomingToken);
            var newRefreshToken = auth.CreateRefreshToken();
            await sessions.CreateAsync(user.UserId, newRefreshToken, session.Provider);

            if (opts.UseRefreshCookies)
            {
                AppendRefreshCookie(context, opts, newRefreshToken, prefix);
                return Results.Ok(new { accessToken = auth.IssueAccessToken(user) });
            }

            return Results.Ok(new
            {
                accessToken = auth.IssueAccessToken(user),
                refreshToken = newRefreshToken
            });
        });

        // POST /logout
        group.MapPost("logout", async (
            LogoutRequest body,
            ISessionStore sessions,
            IEnumerable<IOAuthProvider> providers,
            IAuthHooks hooks,
            IOptions<OAuthOptions> options,
            HttpContext context) =>
        {
            var opts = options.Value;
            var incomingToken = opts.UseRefreshCookies
                ? context.Request.Cookies[opts.RefreshCookieName]
                : body.RefreshToken;

            if (!opts.UseRefreshCookies && string.IsNullOrWhiteSpace(incomingToken))
                return Results.BadRequest(new { message = "refreshToken is required." });

            var session = incomingToken is not null
                ? await sessions.GetAsync(incomingToken)
                : null;

            if (session is not null)
            {
                // Attempt to revoke the token with the OAuth provider
                var provider = GetProvider(providers, session.Provider);
                if (provider is not null)
                {
                    try
                    {
                        await provider.RevokeTokenAsync(incomingToken!);
                    }
                    catch
                    {
                        // Provider revocation failures should not prevent logout
                        // The token is still revoked in our session store
                    }
                }

                // Call the logout hook for app-specific cleanup
                await hooks.OnSignedOutAsync(session.UserId, session.Provider);
            }

            if (incomingToken is not null)
                await sessions.DeleteAsync(incomingToken);

            if (opts.UseRefreshCookies)
                DeleteRefreshCookie(context, opts, prefix);

            return Results.NoContent();
        });

        // Extension flow endpoints — only registered when Extension flow is enabled
        var flows = app.ServiceProvider.GetRequiredService<IOptions<OAuthOptions>>().Value.Flows;
        if (flows.HasFlag(AuthFlows.Extension))
        {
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

                if (state.Length > 512)
                    return Results.BadRequest(new { message = "state parameter exceeds maximum allowed length." });

                var oauthProvider = GetProvider(providers, provider);
                if (oauthProvider is null)
                    return Results.BadRequest(new { message = $"Unknown provider '{provider}'." });

                await authStates.CreateAsync(state);
                var internalState = auth.CreateStateToken(provider, extState: state);
                var callbackUri = BuildCallbackUri(options.Value, request, prefix);
                return Results.Redirect(oauthProvider.BuildAuthorizationUrl(callbackUri, internalState));
        // Note: /exchange is always registered (not flow-conditional) because it's used by both flows:
        // - Web flow: one-time nonce exchange for tokens at callback
        // - Extension flow: extension polls for pending auth state
            });
        }

        group.MapGet("exchange", async (
            string state,
            IAuthStateStore authStates,
            IUserStore users,
            IAuthService auth,
            IOptions<OAuthOptions> options,
            HttpContext context) =>
        {
            // Used by both flows:
            // - Web flow: client exchanges the nonce for tokens (one-time)
            // - Extension flow: extension polls continuously until OAuth completes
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

            // Prevent caching of tokens by browsers and intermediary proxies
            context.Response.Headers.CacheControl = "no-store";

            var opts = options.Value;
            if (opts.UseRefreshCookies)
            {
                AppendRefreshCookie(context, opts, refreshToken, prefix);
                return Results.Ok(new { accessToken });
            }

            return Results.Ok(new { accessToken, refreshToken });
        });

        return app;
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private static IOAuthProvider? GetProvider(IEnumerable<IOAuthProvider> providers, string name) =>
        providers.FirstOrDefault(p => p.Name.Equals(name, StringComparison.OrdinalIgnoreCase));

    private static string BuildCallbackUri(OAuthOptions options, HttpRequest request, string prefix)
    {
        var baseUrl = string.IsNullOrEmpty(options.CallbackBaseUrl)
            ? $"{request.Scheme}://{request.Host}"
            : options.CallbackBaseUrl;
        return $"{baseUrl}/{prefix.Trim('/')}/callback";
    }

    private static string BuildFrontendBase(OAuthOptions options, HttpRequest request)
    {
        if (!string.IsNullOrEmpty(options.FrontendUrl)) return options.FrontendUrl;
        if (!string.IsNullOrEmpty(options.CallbackBaseUrl)) return options.CallbackBaseUrl;
        return $"{request.Scheme}://{request.Host}";
    }

    private static void AppendRefreshCookie(HttpContext ctx, OAuthOptions opts, string token, string prefix) =>
        ctx.Response.Cookies.Append(opts.RefreshCookieName, token, new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.Lax,
            Path = $"/{prefix.Trim('/')}/refresh",
            MaxAge = TimeSpan.FromDays(opts.RefreshTokenDays),
        });

    private static void DeleteRefreshCookie(HttpContext ctx, OAuthOptions opts, string prefix) =>
        ctx.Response.Cookies.Delete(opts.RefreshCookieName, new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.Lax,
            Path = $"/{prefix.Trim('/')}/refresh",
        });

    private static async Task<(User user, bool isNew)> UpsertUserAsync(
        IUserStore users, OAuthUserInfo info, string provider)
    {
        // Atomically get or create user to prevent TOCTOU race condition
        var (user, isNew) = await users.GetOrCreateAsync(info.Email, () => new User
        {
            UserId = Guid.NewGuid().ToString("N"),
            Email = info.Email,
            DisplayName = info.DisplayName,
            Providers = [provider],
            CreatedAt = DateTimeOffset.UtcNow.ToString("O"),
            LastLoginAt = DateTimeOffset.UtcNow.ToString("O")
        });

        // If we didn't create the user, update it to add the provider and refresh login time
        if (!isNew)
        {
            if (!user.Providers.Contains(provider, StringComparer.OrdinalIgnoreCase))
                user.Providers.Add(provider);

            user.LastLoginAt = DateTimeOffset.UtcNow.ToString("O");
            await users.SaveAsync(user);
        }

        return (user, isNew);
    }
}
