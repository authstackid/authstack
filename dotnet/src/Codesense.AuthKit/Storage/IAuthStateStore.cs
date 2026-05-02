using Codesense.AuthKit.Models;

namespace Codesense.AuthKit.Storage;

/// <summary>Persistence for transient OAuth flow state.
/// Used by the web nonce-exchange flow (always required) and the extension polling flow.</summary>
public interface IAuthStateStore
{
    Task CreateAsync(string stateToken);
    Task<AuthState?> GetAsync(string stateToken);
    Task CompleteAsync(string stateToken, string userId, string refreshToken);
    Task DeleteAsync(string stateToken);
}
