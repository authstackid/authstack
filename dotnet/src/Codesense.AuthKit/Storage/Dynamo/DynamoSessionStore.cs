using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Models;
using Codesense.AuthKit.Storage.Dynamo.Entities;
using Microsoft.Extensions.Options;

namespace Codesense.AuthKit.Storage.Dynamo;

internal class DynamoSessionStore(DynamoAuthDb db, IOptions<OAuthOptions> options) : ISessionStore
{
    private readonly int _refreshTokenDays = options.Value.RefreshTokenDays;

    public async Task<Session> CreateAsync(string userId, string refreshToken, string provider)
    {
        var session = new Session
        {
            RefreshToken = refreshToken,
            UserId = userId,
            Provider = provider,
            ExpiresAt = DateTimeOffset.UtcNow.AddDays(_refreshTokenDays).ToString("O"),
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        await db.SaveAsync(ToEntity(session));
        return session;
    }

    public async Task<Session?> GetAsync(string refreshToken)
    {
        var entity = await db.GetAsync<SessionEntity>(refreshToken);
        return entity is null ? null : ToModel(entity);
    }

    public Task DeleteAsync(string refreshToken) =>
        db.DeleteAsync<SessionEntity>(refreshToken);

    private static Session ToModel(SessionEntity e) => new()
    {
        RefreshToken = e.RefreshToken,
        UserId = e.UserId,
        Provider = e.Provider,
        ExpiresAt = e.ExpiresAt,
        CreatedAt = e.CreatedAt
    };

    private static SessionEntity ToEntity(Session s) => new()
    {
        RefreshToken = s.RefreshToken,
        UserId = s.UserId,
        Provider = s.Provider,
        ExpiresAt = s.ExpiresAt,
        CreatedAt = s.CreatedAt
    };
}
