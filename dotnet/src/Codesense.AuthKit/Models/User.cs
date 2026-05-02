namespace Codesense.AuthKit.Models;

public class User
{
    public string UserId { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;

    /// <summary>OAuth2 provider names connected to this user, e.g. "google", "github".</summary>
    public List<string> Providers { get; set; } = [];

    public string CreatedAt { get; set; } = string.Empty;
    public string LastLoginAt { get; set; } = string.Empty;
}
