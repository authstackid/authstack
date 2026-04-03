using Codesense.OAuth.Models;

namespace Codesense.OAuth.Storage.InMemory;

public class InMemoryAuthStateStore : IAuthStateStore
{
    private const int TtlMinutes = 10;
    private readonly Dictionary<string, AuthState> _states = [];

    public Task CreateAsync(string stateToken)
    {
        _states[stateToken] = new AuthState
        {
            StateToken = stateToken,
            Ttl = DateTimeOffset.UtcNow.AddMinutes(TtlMinutes).ToUnixTimeSeconds(),
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        return Task.CompletedTask;
    }

    public Task<AuthState?> GetAsync(string stateToken) =>
        Task.FromResult(_states.GetValueOrDefault(stateToken));

    public Task CompleteAsync(string stateToken, string userId, string refreshToken)
    {
        if (_states.TryGetValue(stateToken, out var state))
        {
            state.UserId = userId;
            state.RefreshToken = refreshToken;
        }
        return Task.CompletedTask;
    }

    public Task DeleteAsync(string stateToken)
    {
        _states.Remove(stateToken);
        return Task.CompletedTask;
    }
}
