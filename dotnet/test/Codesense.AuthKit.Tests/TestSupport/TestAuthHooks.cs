using Codesense.AuthKit.Hooks;
using Codesense.AuthKit.Models;

namespace Codesense.AuthKit.Tests.TestSupport;

public class TestAuthHooks : IAuthHooks
{
    public List<(User User, bool IsNew)> SignInCalls { get; } = [];
    public List<(string UserId, string Provider)> LogoutCalls { get; } = [];

    public Task OnSignedInAsync(User user, bool isNew)
    {
        SignInCalls.Add((user, isNew));
        return Task.CompletedTask;
    }

    public Task OnSignedOutAsync(string userId, string provider)
    {
        LogoutCalls.Add((userId, provider));
        return Task.CompletedTask;
    }
}
