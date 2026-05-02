using System.Collections.Concurrent;
using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Models;
using Microsoft.Extensions.Options;

namespace Codesense.AuthKit.Storage.InMemory;

public class InMemorySessionStore(IOptions<OAuthOptions> options) : ISessionStore
{
    private readonly int _refreshTokenDays = options.Value.RefreshTokenDays;
    private readonly ConcurrentDictionary<string, Session> _sessions = new();

    public Task<Session> CreateAsync(string userId, string refreshToken, string provider)
    {
        var session = new Session
        {
            RefreshToken = refreshToken,
            UserId = userId,
            Provider = provider,
            ExpiresAt = DateTimeOffset.UtcNow.AddDays(_refreshTokenDays).ToString("O"),
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        _sessions[refreshToken] = session;
        return Task.FromResult(session);
    }

    public Task<Session?> GetAsync(string refreshToken)
    {
        if (!_sessions.TryGetValue(refreshToken, out var session))
            return Task.FromResult<Session?>(null);

        // Enforce expiry at the store level for consistency with the DynamoDB TTL contract.
        if (DateTimeOffset.TryParse(session.ExpiresAt, out var expiresAt) && expiresAt < DateTimeOffset.UtcNow)
        {
            _sessions.TryRemove(refreshToken, out _);
            return Task.FromResult<Session?>(null);
        }

        return Task.FromResult<Session?>(session);
    }

    public Task DeleteAsync(string refreshToken)
    {
        _sessions.TryRemove(refreshToken, out _);
        return Task.CompletedTask;
    }
}
