using Codesense.OAuth.Providers;

namespace Codesense.OAuth.Tests.TestSupport;

/// <summary>Fake OAuth provider for testing. Returns predictable user info without any HTTP calls.</summary>
public class TestOAuthProvider : IOAuthProvider
{
    public string Name => "test";

    public string AuthorizationUrlBase { get; set; } = "https://test.provider/authorize";

    public OAuthUserInfo UserInfo { get; set; } = new("test@example.com", "Test User");

    public string BuildAuthorizationUrl(string redirectUri, string state) =>
        $"{AuthorizationUrlBase}?redirect_uri={Uri.EscapeDataString(redirectUri)}&state={Uri.EscapeDataString(state)}";

    public Task<OAuthUserInfo> ExchangeCodeAsync(string code, string redirectUri) =>
        Task.FromResult(UserInfo);
}
