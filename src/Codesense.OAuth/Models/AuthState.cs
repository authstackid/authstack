namespace Codesense.OAuth.Models;

/// <summary>Transient record used by the extension OAuth flow to bridge the browser
/// callback back to the polling extension client.</summary>
public class AuthState
{
    public string StateToken { get; set; } = string.Empty;
    public string? UserId { get; set; }
    public string? RefreshToken { get; set; }
    public long Ttl { get; set; }
    public string CreatedAt { get; set; } = string.Empty;
}
