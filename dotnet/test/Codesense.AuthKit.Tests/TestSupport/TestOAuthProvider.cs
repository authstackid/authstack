using Codesense.AuthKit.Providers;

namespace Codesense.AuthKit.Tests.TestSupport;

/// <summary>Fake OAuth provider for testing. Returns predictable user info without any HTTP calls.</summary>
public class TestOAuthProvider : IOAuthProvider
{
    public string Name => "test";

    public string AuthorizationUrlBase { get; set; } = "https://test.provider/authorize";

    public OAuthUserInfo UserInfo { get; set; } = new("test@example.com", "Test User");

    /// <summary>When set, ExchangeCodeAsync throws this exception instead of returning UserInfo.</summary>
    public Exception? ExchangeException { get; set; }

    /// <summary>When set, RevokeTokenAsync throws this exception instead of completing successfully.</summary>
    public Exception? RevokeException { get; set; }

    public string BuildAuthorizationUrl(string redirectUri, string state) =>
        $"{AuthorizationUrlBase}?redirect_uri={Uri.EscapeDataString(redirectUri)}&state={Uri.EscapeDataString(state)}";

    public Task<OAuthUserInfo> ExchangeCodeAsync(string code, string redirectUri)
    {
        if (ExchangeException is not null)
            throw ExchangeException;
        return Task.FromResult(UserInfo);
    }

    public Task RevokeTokenAsync(string refreshToken)
    {
        if (RevokeException is not null)
            throw RevokeException;
        return Task.CompletedTask;
    }
}
