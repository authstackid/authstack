using System.Net.Http.Json;
using System.Text.Json;
using Codesense.OAuth.Services;
using Codesense.OAuth.Tests.TestSupport;
using Microsoft.Extensions.DependencyInjection;

namespace Codesense.OAuth.Tests.Endpoints;

public class LogoutEndpointTests
{
    private static async Task<string> SignInAsync(TestWebApp web)
    {
        using var scope = web.GetServiceScope();
        var state = scope.ServiceProvider.GetRequiredService<IAuthService>().CreateStateToken("test");

        var response = await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=any&state={Uri.EscapeDataString(state)}",
            HttpCompletionOption.ResponseHeadersRead);

        var location = response.Headers.Location!.ToString();
        var fragment = location[(location.IndexOf('?') + 1)..];
        var qs = System.Web.HttpUtility.ParseQueryString(fragment);
        return Uri.UnescapeDataString(qs["refreshToken"]!);
    }

    [Fact]
    public async Task Logout_ValidToken_ReturnsNoContent()
    {
        await using var web = await TestWebApp.CreateAsync();
        var refreshToken = await SignInAsync(web);

        var response = await web.Client.PostAsJsonAsync("/api/v1/auth/logout",
            new { refreshToken });

        Assert.Equal(System.Net.HttpStatusCode.NoContent, response.StatusCode);
    }

    [Fact]
    public async Task Logout_InvalidatesToken()
    {
        await using var web = await TestWebApp.CreateAsync();
        var refreshToken = await SignInAsync(web);

        await web.Client.PostAsJsonAsync("/api/v1/auth/logout", new { refreshToken });

        // Refresh after logout should fail
        var response = await web.Client.PostAsJsonAsync("/api/v1/auth/refresh",
            new { refreshToken });
        Assert.Equal(System.Net.HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task Logout_UnknownToken_ReturnsNoContent()
    {
        await using var web = await TestWebApp.CreateAsync();

        // Logout with unknown token is idempotent — no error
        var response = await web.Client.PostAsJsonAsync("/api/v1/auth/logout",
            new { refreshToken = "unknown-token" });

        Assert.Equal(System.Net.HttpStatusCode.NoContent, response.StatusCode);
    }
}
