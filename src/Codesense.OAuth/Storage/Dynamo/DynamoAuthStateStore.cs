using Codesense.OAuth.Models;
using Codesense.OAuth.Storage.Dynamo.Entities;

namespace Codesense.OAuth.Storage.Dynamo;

internal class DynamoAuthStateStore(DynamoAuthDb db) : IAuthStateStore
{
    private const int TtlMinutes = 10;

    public Task CreateAsync(string stateToken)
    {
        var entity = new AuthStateEntity
        {
            StateToken = stateToken,
            Ttl = DateTimeOffset.UtcNow.AddMinutes(TtlMinutes).ToUnixTimeSeconds(),
            CreatedAt = DateTimeOffset.UtcNow.ToString("O")
        };
        return db.SaveAsync(entity);
    }

    public async Task<AuthState?> GetAsync(string stateToken)
    {
        var entity = await db.GetAsync<AuthStateEntity>(stateToken);
        return entity is null ? null : ToModel(entity);
    }

    public async Task CompleteAsync(string stateToken, string userId, string refreshToken)
    {
        var entity = await db.GetAsync<AuthStateEntity>(stateToken);
        if (entity is null) return;

        entity.UserId = userId;
        entity.RefreshToken = refreshToken;
        await db.SaveAsync(entity);
    }

    public Task DeleteAsync(string stateToken) =>
        db.DeleteAsync<AuthStateEntity>(stateToken);

    private static AuthState ToModel(AuthStateEntity e) => new()
    {
        StateToken = e.StateToken,
        UserId = e.UserId,
        RefreshToken = e.RefreshToken,
        Ttl = e.Ttl,
        CreatedAt = e.CreatedAt
    };
}
