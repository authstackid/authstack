using System.IdentityModel.Tokens.Jwt;
using System.Net.Http.Json;
using System.Text.Json;
using Codesense.OAuth.Configuration;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;

namespace Codesense.OAuth.Providers.Microsoft;

public class MicrosoftOAuthProvider(IHttpClientFactory http, IOptions<OAuthOptions> options) : IOAuthProvider
{
    private readonly string _clientId = options.Value.Microsoft.ClientId;
    private readonly string _clientSecret = options.Value.Microsoft.ClientSecret;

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
        var client = http.CreateClient();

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

        // Decode id_token (trusted — received directly from Microsoft's token endpoint over HTTPS)
        var handler = new JwtSecurityTokenHandler();
        var jwt = handler.ReadJwtToken(idToken);

        var email = jwt.Claims.FirstOrDefault(c => c.Type == "email")?.Value
            ?? jwt.Claims.FirstOrDefault(c => c.Type == "preferred_username")?.Value
            ?? throw new InvalidOperationException("Microsoft id_token missing email claim.");

        var name = jwt.Claims.FirstOrDefault(c => c.Type == "name")?.Value ?? email;

        return new OAuthUserInfo(email, name);
    }
}
