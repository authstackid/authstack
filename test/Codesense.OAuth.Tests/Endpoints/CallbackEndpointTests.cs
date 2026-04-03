using Codesense.OAuth.Services;
using Codesense.OAuth.Tests.TestSupport;
using Microsoft.Extensions.DependencyInjection;

namespace Codesense.OAuth.Tests.Endpoints;

public class CallbackEndpointTests
{
    private static string GetStateToken(TestWebApp web, string provider = "test")
    {
        using var scope = web.GetServiceScope();
        return scope.ServiceProvider.GetRequiredService<IAuthService>().CreateStateToken(provider);
    }

    [Fact]
    public async Task Callback_InvalidState_ReturnsBadRequest()
    {
        await using var web = await TestWebApp.CreateAsync();
        var response = await web.Client.GetAsync("/api/v1/auth/callback?code=abc&state=invalid");

        Assert.Equal(System.Net.HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Callback_UnknownProvider_ReturnsBadRequest()
    {
        await using var web = await TestWebApp.CreateAsync();
        var state = GetStateToken(web, provider: "unknown");

        var response = await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=abc&state={Uri.EscapeDataString(state)}");

        Assert.Equal(System.Net.HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Callback_ValidRequest_RedirectsToFrontendWithTokens()
    {
        await using var web = await TestWebApp.CreateAsync();
        var state = GetStateToken(web);

        var response = await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=any&state={Uri.EscapeDataString(state)}",
            HttpCompletionOption.ResponseHeadersRead);

        Assert.Equal(System.Net.HttpStatusCode.Redirect, response.StatusCode);
        var location = response.Headers.Location?.ToString();
        Assert.NotNull(location);
        Assert.StartsWith("http://localhost:5173/#/auth/callback", location);
        Assert.Contains("accessToken=", location);
        Assert.Contains("refreshToken=", location);
    }

    [Fact]
    public async Task Callback_NewUser_HookCalledWithIsNewTrue()
    {
        await using var web = await TestWebApp.CreateAsync();
        var state = GetStateToken(web);

        await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=any&state={Uri.EscapeDataString(state)}",
            HttpCompletionOption.ResponseHeadersRead);

        Assert.Single(web.Hooks.Calls);
        Assert.True(web.Hooks.Calls[0].IsNew);
        Assert.Equal("test@example.com", web.Hooks.Calls[0].User.Email);
    }

    [Fact]
    public async Task Callback_ExistingUser_HookCalledWithIsNewFalse()
    {
        await using var web = await TestWebApp.CreateAsync();

        // First sign-in — new user
        var state1 = GetStateToken(web);
        await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=any&state={Uri.EscapeDataString(state1)}",
            HttpCompletionOption.ResponseHeadersRead);

        // Second sign-in — same email, existing user
        var state2 = GetStateToken(web);
        await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=any&state={Uri.EscapeDataString(state2)}",
            HttpCompletionOption.ResponseHeadersRead);

        Assert.Equal(2, web.Hooks.Calls.Count);
        Assert.True(web.Hooks.Calls[0].IsNew);
        Assert.False(web.Hooks.Calls[1].IsNew);
    }
}
