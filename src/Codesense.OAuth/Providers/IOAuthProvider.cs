namespace Codesense.OAuth.Providers;

public interface IOAuthProvider
{
    string Name { get; }
    string BuildAuthorizationUrl(string redirectUri, string state);
    Task<OAuthUserInfo> ExchangeCodeAsync(string code, string redirectUri);
}

public record OAuthUserInfo(string Email, string DisplayName);
