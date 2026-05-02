using Codesense.AuthKit.Models;

namespace Codesense.AuthKit.Storage;

public interface ISessionStore
{
    Task<Session> CreateAsync(string userId, string refreshToken, string provider);
    Task<Session?> GetAsync(string refreshToken);
    Task DeleteAsync(string refreshToken);
}
