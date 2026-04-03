using Codesense.OAuth.Configuration;
using Codesense.OAuth.Models;
using Microsoft.Extensions.Options;

namespace Codesense.OAuth.Storage.InMemory;

public class InMemorySessionStore(IOptions<OAuthOptions> options) : ISessionStore
{
    private readonly int _refreshTokenDays = options.Value.RefreshTokenDays;
    private readonly Dictionary<string, Session> _sessions = [];

    public Task<Session> CreateAsync(string userId, string refreshToken)
    {
        var session = new Session
        {
            RefreshToken = refreshToken,
            UserId = userId,
            ExpiresAt = DateTimeOffset.UtcNow.AddDays(_refreshTokenDays).ToString("O"),
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        _sessions[refreshToken] = session;
        return Task.FromResult(session);
    }

    public Task<Session?> GetAsync(string refreshToken) =>
        Task.FromResult(_sessions.GetValueOrDefault(refreshToken));

    public Task DeleteAsync(string refreshToken)
    {
        _sessions.Remove(refreshToken);
        return Task.CompletedTask;
    }
}
