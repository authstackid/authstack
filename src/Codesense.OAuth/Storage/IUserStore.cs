using Codesense.OAuth.Models;

namespace Codesense.OAuth.Storage;

public interface IUserStore
{
    Task<User?> GetAsync(string userId);
    Task<User?> GetByEmailAsync(string email);
    Task SaveAsync(User user);
}
