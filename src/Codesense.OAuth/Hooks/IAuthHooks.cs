using Codesense.OAuth.Models;

namespace Codesense.OAuth.Hooks;

/// <summary>Implement this interface in the consuming app to hook into auth lifecycle events.
/// Register via services.AddCodesenseOAuth().WithHooks&lt;T&gt;().</summary>
public interface IAuthHooks
{
    /// <summary>Called after a user successfully signs in via OAuth.
    /// Use this to create app-specific records (e.g. account, subscription) on first sign-in.</summary>
    Task OnSignedInAsync(User user, bool isNew);
}

/// <summary>Default no-op implementation used when the consuming app does not register hooks.</summary>
internal class NullAuthHooks : IAuthHooks
{
    public Task OnSignedInAsync(User user, bool isNew) => Task.CompletedTask;
}
