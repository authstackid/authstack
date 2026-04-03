using Codesense.OAuth.Models;

namespace Codesense.OAuth.Storage;

/// <summary>Persistence for transient extension OAuth flow state.
/// Only required when <see cref="Configuration.AuthFlows.Extension"/> is enabled.</summary>
public interface IAuthStateStore
{
    Task CreateAsync(string stateToken);
    Task<AuthState?> GetAsync(string stateToken);
    Task CompleteAsync(string stateToken, string userId, string refreshToken);
    Task DeleteAsync(string stateToken);
}
