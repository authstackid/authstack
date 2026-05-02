using System.Collections.Concurrent;
using Codesense.AuthKit.Models;

namespace Codesense.AuthKit.Storage.InMemory;

public class InMemoryAuthStateStore : IAuthStateStore
{
    private const int TtlMinutes = 10;
    private readonly ConcurrentDictionary<string, AuthState> _states = new();

    public Task CreateAsync(string stateToken)
    {
        var expiresAt = DateTimeOffset.UtcNow.AddMinutes(TtlMinutes);
        var authState = new AuthState
        {
            StateToken = stateToken,
            ExpiresAt = expiresAt.ToString("O"),
            Ttl = expiresAt.ToUnixTimeSeconds(),
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        
        if (!_states.TryAdd(stateToken, authState))
            throw new InvalidOperationException($"State token '{stateToken}' already exists. Possible duplicate or replay attempt.");
        
        return Task.CompletedTask;
    }

    public Task<AuthState?> GetAsync(string stateToken)
    {
        if (!_states.TryGetValue(stateToken, out var state))
            return Task.FromResult<AuthState?>(null);

        // Check expiry using the ISO-8601 string format (consistent with Session.ExpiresAt)
        if (!DateTimeOffset.TryParse(state.ExpiresAt, out var expiresAt) || expiresAt < DateTimeOffset.UtcNow)
        {
            _states.TryRemove(stateToken, out _);
            return Task.FromResult<AuthState?>(null);
        }

        return Task.FromResult<AuthState?>(state);
    }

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
        _states.TryRemove(stateToken, out _);
        return Task.CompletedTask;
    }
}
