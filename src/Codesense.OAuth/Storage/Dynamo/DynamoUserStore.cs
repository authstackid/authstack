using Codesense.OAuth.Models;
using Codesense.OAuth.Storage.Dynamo.Entities;

namespace Codesense.OAuth.Storage.Dynamo;

internal class DynamoUserStore(DynamoAuthDb db) : IUserStore
{
    public async Task<User?> GetAsync(string userId)
    {
        var entity = await db.GetAsync<UserEntity>(userId);
        return entity is null ? null : ToModel(entity);
    }

    public async Task<User?> GetByEmailAsync(string email)
    {
        var results = await db.QueryIndexAsync<UserEntity>("email-index", "email", email);
        var entity = results.FirstOrDefault();
        return entity is null ? null : ToModel(entity);
    }

    public Task SaveAsync(User user) =>
        db.SaveAsync(ToEntity(user));
    
    public async Task<(User user, bool isNew)> GetOrCreateAsync(string email, Func<User> factory)
    {
        // Check if user exists
        var existing = await GetByEmailAsync(email);
        if (existing is not null)
            return (existing, false);
        
        // Create new user
        var newUser = factory();
        await SaveAsync(newUser);
        
        // Verify we created it (not a repeat if another request beat us to it)
        var verified = await GetByEmailAsync(email);
        var isNew = verified?.UserId == newUser.UserId;
        
        return (verified ?? newUser, isNew);
    }

    private static User ToModel(UserEntity e) => new()
    {
        UserId = e.UserId,
        Email = e.Email,
        DisplayName = e.DisplayName,
        Providers = e.Providers,
        CreatedAt = e.CreatedAt,
        LastLoginAt = e.LastLoginAt
    };

    private static UserEntity ToEntity(User u) => new()
    {
        UserId = u.UserId,
        Email = u.Email,
        DisplayName = u.DisplayName,
        Providers = u.Providers,
        CreatedAt = u.CreatedAt,
        LastLoginAt = u.LastLoginAt
    };
}
