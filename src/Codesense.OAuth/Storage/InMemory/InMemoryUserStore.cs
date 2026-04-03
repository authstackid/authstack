using Codesense.OAuth.Models;

namespace Codesense.OAuth.Storage.InMemory;

public class InMemoryUserStore : IUserStore
{
    private readonly Dictionary<string, User> _byId = [];
    private readonly Dictionary<string, User> _byEmail = [];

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
}
