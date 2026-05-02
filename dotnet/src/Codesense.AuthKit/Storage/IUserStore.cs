using Codesense.AuthKit.Models;

namespace Codesense.AuthKit.Storage;

public interface IUserStore
{
    Task<User?> GetAsync(string userId);
    Task<User?> GetByEmailAsync(string email);
    Task SaveAsync(User user);
    
    /// <summary>
    /// Atomically retrieves a user by email or creates one if it doesn't exist.
    /// Prevents TOCTOU (time-of-check-time-of-use) race conditions during concurrent sign-ups.
    /// </summary>
    Task<(User user, bool isNew)> GetOrCreateAsync(string email, Func<User> factory);
}
