using Codesense.OAuth.Models;

namespace Codesense.OAuth.Storage;

public interface ISessionStore
{
    Task<Session> CreateAsync(string userId, string refreshToken, string provider);
    Task<Session?> GetAsync(string refreshToken);
    Task DeleteAsync(string refreshToken);
}
