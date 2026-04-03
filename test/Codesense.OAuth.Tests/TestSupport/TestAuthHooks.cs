using Codesense.OAuth.Hooks;
using Codesense.OAuth.Models;

namespace Codesense.OAuth.Tests.TestSupport;

public class TestAuthHooks : IAuthHooks
{
    public List<(User User, bool IsNew)> Calls { get; } = [];

    public Task OnSignedInAsync(User user, bool isNew)
    {
        Calls.Add((user, isNew));
        return Task.CompletedTask;
    }
}
