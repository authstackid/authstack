using System.Net.Http.Json;
using System.Text.Json;
using Codesense.OAuth.Configuration;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;

namespace Codesense.OAuth.Providers.Google;

public class GoogleOAuthProvider(IHttpClientFactory http, IOptions<OAuthOptions> options) : IOAuthProvider
{
    private readonly string _clientId = options.Value.Google.ClientId;
    private readonly string _clientSecret = options.Value.Google.ClientSecret;

    public string Name => "google";

    public string BuildAuthorizationUrl(string redirectUri, string state)
    {
        var query = QueryString.Create(
        [
            KeyValuePair.Create<string, string?>("client_id", _clientId),
            KeyValuePair.Create<string, string?>("redirect_uri", redirectUri),
            KeyValuePair.Create<string, string?>("response_type", "code"),
            KeyValuePair.Create<string, string?>("scope", "openid email profile"),
            KeyValuePair.Create<string, string?>("state", state),
            KeyValuePair.Create<string, string?>("access_type", "offline")
        ]);
        return "https://accounts.google.com/o/oauth2/v2/auth" + query;
    }

    public async Task<OAuthUserInfo> ExchangeCodeAsync(string code, string redirectUri)
    {
        var client = http.CreateClient();

        var tokenResponse = await client.PostAsync(
            "https://oauth2.googleapis.com/token",
            new FormUrlEncodedContent(
            [
                KeyValuePair.Create("code", code),
                KeyValuePair.Create("client_id", _clientId),
                KeyValuePair.Create("client_secret", _clientSecret),
                KeyValuePair.Create("redirect_uri", redirectUri),
                KeyValuePair.Create("grant_type", "authorization_code")
            ]));

        tokenResponse.EnsureSuccessStatusCode();
        var tokenJson = await tokenResponse.Content.ReadFromJsonAsync<JsonElement>();
        var accessToken = tokenJson.GetProperty("access_token").GetString()
            ?? throw new InvalidOperationException("Google token response missing access_token.");

        using var profileRequest = new HttpRequestMessage(
            HttpMethod.Get, "https://www.googleapis.com/oauth2/v2/userinfo");
        profileRequest.Headers.Authorization = new("Bearer", accessToken);

        var profileResponse = await client.SendAsync(profileRequest);
        profileResponse.EnsureSuccessStatusCode();
        var profile = await profileResponse.Content.ReadFromJsonAsync<JsonElement>();

        var emailVerified = profile.TryGetProperty("verified_email", out var v) && v.GetBoolean();
        if (!emailVerified)
            throw new InvalidOperationException("Google account email is not verified.");

        var email = profile.GetProperty("email").GetString()
            ?? throw new InvalidOperationException("Google profile missing email.");
        var name = profile.TryGetProperty("name", out var n) ? n.GetString() ?? email : email;

        return new OAuthUserInfo(email, name);
    }
}
