using System.Collections.Concurrent;
using Codesense.AuthKit.Models;

namespace Codesense.AuthKit.Storage.InMemory;

public class InMemoryUserStore : IUserStore
{
    private readonly ConcurrentDictionary<string, User> _byId = new();
    private readonly ConcurrentDictionary<string, User> _byEmail = new();

    public Task<User?> GetAsync(string userId) =>
        Task.FromResult(_byId.GetValueOrDefault(userId));

    public Task<User?> GetByEmailAsync(string email) =>
        Task.FromResult(_byEmail.GetValueOrDefault(email.ToLowerInvariant()));

    public Task SaveAsync(User user)
    {
        _byId[user.UserId] = user;
        _byEmail[user.Email.ToLowerInvariant()] = user;
        return Task.CompletedTask;
    }

    public Task<(User user, bool isNew)> GetOrCreateAsync(string email, Func<User> factory)
    {
        var normalizedEmail = email.ToLowerInvariant();
        var isNew = false;
        
        var user = _byEmail.AddOrUpdate(
            normalizedEmail,
            _ => {
                var newUser = factory();
                _byId[newUser.UserId] = newUser;
                isNew = true;
                return newUser;
            },
            (_, existing) => existing
        );
        
        return Task.FromResult((user, isNew));
    }
}
