using System.IdentityModel.Tokens.Jwt;
using System.Net.Http.Json;
using System.Text.Json;
using Codesense.OAuth.Configuration;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Protocols;
using Microsoft.IdentityModel.Protocols.OpenIdConnect;
using Microsoft.IdentityModel.Tokens;

namespace Codesense.OAuth.Providers.Microsoft;

public class MicrosoftOAuthProvider(IHttpClientFactory http, IOptions<OAuthOptions> options, ILogger<MicrosoftOAuthProvider>? logger = null) : IOAuthProvider
{
    private readonly string _clientId = options.Value.Microsoft.ClientId;
    private readonly string _clientSecret = options.Value.Microsoft.ClientSecret;
    private readonly ILogger<MicrosoftOAuthProvider>? _logger = logger;
    private readonly HttpClient _httpClient = http.CreateClient();
    
    // Cache the OpenID Connect configuration metadata for 24 hours to avoid repeated HTTP calls
    private static readonly ConfigurationManager<OpenIdConnectConfiguration> _configManager =
        new ConfigurationManager<OpenIdConnectConfiguration>(
            "https://login.microsoftonline.com/common/.well-known/openid-configuration",
            new OpenIdConnectConfigurationRetriever(),
            new HttpDocumentRetriever(new HttpClient { Timeout = TimeSpan.FromSeconds(10)  })
        )
        {
            AutomaticRefreshInterval = TimeSpan.FromHours(24),
            RefreshInterval = TimeSpan.FromHours(1)
        };

    public string Name => "microsoft";

    public string BuildAuthorizationUrl(string redirectUri, string state)
    {
        var query = QueryString.Create(
        [
            KeyValuePair.Create<string, string?>("client_id", _clientId),
            KeyValuePair.Create<string, string?>("response_type", "code"),
            KeyValuePair.Create<string, string?>("redirect_uri", redirectUri),
            KeyValuePair.Create<string, string?>("scope", "openid email profile"),
            KeyValuePair.Create<string, string?>("state", state),
            KeyValuePair.Create<string, string?>("response_mode", "query")
        ]);
        return "https://login.microsoftonline.com/common/oauth2/v2.0/authorize" + query;
    }

    public async Task<OAuthUserInfo> ExchangeCodeAsync(string code, string redirectUri)
    {
        var client = _httpClient;

        var tokenResponse = await client.PostAsync(
            "https://login.microsoftonline.com/common/oauth2/v2.0/token",
            new FormUrlEncodedContent(
            [
                KeyValuePair.Create("code", code),
                KeyValuePair.Create("client_id", _clientId),
                KeyValuePair.Create("client_secret", _clientSecret),
                KeyValuePair.Create("redirect_uri", redirectUri),
                KeyValuePair.Create("grant_type", "authorization_code"),
                KeyValuePair.Create("scope", "openid email profile")
            ]));

        tokenResponse.EnsureSuccessStatusCode();
        var tokenJson = await tokenResponse.Content.ReadFromJsonAsync<JsonElement>();
        var idToken = tokenJson.GetProperty("id_token").GetString()
            ?? throw new InvalidOperationException("Microsoft token response missing id_token.");

        // Validate id_token signature and claims using OpenID Connect configuration
        try
        {
            var openIdConfig = await _configManager.GetConfigurationAsync(CancellationToken.None);
            
            var tokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuer = true,
                ValidIssuer = "https://login.microsoftonline.com/common/v2.0",
                
                ValidateAudience = true,
                ValidAudience = _clientId,
                
                ValidateLifetime = true,
                ClockSkew = TimeSpan.FromSeconds(60),
                
                ValidateIssuerSigningKey = true,
                IssuerSigningKeys = openIdConfig.SigningKeys,
                
                RequireSignedTokens = true
            };

            var handler = new JwtSecurityTokenHandler();
            var principal = handler.ValidateToken(idToken, tokenValidationParameters, out SecurityToken validatedToken);

            if (validatedToken is not JwtSecurityToken jwt)
                throw new InvalidOperationException("Token validation did not return a valid JWT.");

            var email = jwt.Claims.FirstOrDefault(c => c.Type == "email")?.Value
                ?? jwt.Claims.FirstOrDefault(c => c.Type == "preferred_username")?.Value
                ?? throw new InvalidOperationException("Microsoft id_token missing email claim.");

            var name = jwt.Claims.FirstOrDefault(c => c.Type == "name")?.Value ?? email;

            return new OAuthUserInfo(email, name);
        }
        catch (SecurityTokenException ex)
        {
            _logger?.LogError(ex, "Microsoft id_token signature validation failed");
            throw new InvalidOperationException("Microsoft id_token signature validation failed.", ex);
        }
    }

    /// <summary>
    /// Attempts to revoke a token with Microsoft.
    /// Note: The token stored in Codesense.OAuth is an internal refresh token, not Microsoft's access/refresh token.
    /// To fully support provider-side revocation, consuming applications should store Microsoft's refresh token
    /// separately and implement revocation via IAuthHooks.OnSignedOutAsync.
    /// 
    /// See: https://learn.microsoft.com/en-us/azure/active-directory/develop/v2-protocols-oauth-code#refresh-the-access-token
    /// </summary>
    public async Task RevokeTokenAsync(string refreshToken)
    {
        _logger?.LogInformation("Microsoft token revocation called for refresh token. " +
            "Provider-side revocation requires access to Microsoft's refresh token. " +
            "Ensure your application stores Microsoft tokens separately if provider-side revocation is required.");
        
        // Token revocation at provider level would require storing Microsoft's refresh token,
        // which the current architecture doesn't do. The consuming app should handle this via IAuthHooks.
        await Task.CompletedTask;
    }
}
