namespace Codesense.AuthKit.Providers;

public interface IOAuthProvider
{
    string Name { get; }
    string BuildAuthorizationUrl(string redirectUri, string state);
    Task<OAuthUserInfo> ExchangeCodeAsync(string code, string redirectUri);
    
    /// <summary>Revokes a refresh token with the OAuth provider.
    /// This should invalidate the token on the provider's side.
    /// Implementations should be resilient to failures (e.g., token already revoked).</summary>
    Task RevokeTokenAsync(string refreshToken);
}

public record OAuthUserInfo(string Email, string DisplayName);
