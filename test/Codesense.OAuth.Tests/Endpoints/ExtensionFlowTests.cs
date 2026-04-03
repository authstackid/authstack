using System.Net.Http.Json;
using System.Text.Json;
using Codesense.OAuth.Configuration;
using Codesense.OAuth.Tests.TestSupport;

namespace Codesense.OAuth.Tests.Endpoints;

public class ExtensionFlowTests
{
    [Fact]
    public async Task ExtConnect_RedirectsToProviderWithState()
    {
        await using var web = await TestWebApp.CreateAsync(flows: AuthFlows.Web | AuthFlows.Extension);
        var extState = "ext-state-token-123";

        var response = await web.Client.GetAsync(
            $"/api/v1/auth/ext-connect?provider=test&state={Uri.EscapeDataString(extState)}",
            HttpCompletionOption.ResponseHeadersRead);

        Assert.Equal(System.Net.HttpStatusCode.Redirect, response.StatusCode);
        var location = response.Headers.Location?.ToString();
        Assert.NotNull(location);
        Assert.StartsWith("https://test.provider/authorize", location);
    }

    [Fact]
    public async Task ExtConnect_MissingState_ReturnsBadRequest()
    {
        await using var web = await TestWebApp.CreateAsync(flows: AuthFlows.Web | AuthFlows.Extension);

        var response = await web.Client.GetAsync(
            "/api/v1/auth/ext-connect?provider=test&state=");

        Assert.Equal(System.Net.HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Exchange_BeforeCallback_ReturnsPending()
    {
        await using var web = await TestWebApp.CreateAsync(flows: AuthFlows.Web | AuthFlows.Extension);
        var extState = "ext-state-pending";

        // Create the auth state by calling ext-connect
        await web.Client.GetAsync(
            $"/api/v1/auth/ext-connect?provider=test&state={Uri.EscapeDataString(extState)}",
            HttpCompletionOption.ResponseHeadersRead);

        var response = await web.Client.GetAsync(
            $"/api/v1/auth/exchange?state={Uri.EscapeDataString(extState)}");

        Assert.Equal(System.Net.HttpStatusCode.Accepted, response.StatusCode);
    }

    [Fact]
    public async Task Exchange_NonExistentState_ReturnsNotFound()
    {
        await using var web = await TestWebApp.CreateAsync(flows: AuthFlows.Web | AuthFlows.Extension);

        var response = await web.Client.GetAsync(
            "/api/v1/auth/exchange?state=does-not-exist");

        Assert.Equal(System.Net.HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task FullExtensionFlow_ReturnsTokens()
    {
        await using var web = await TestWebApp.CreateAsync(flows: AuthFlows.Web | AuthFlows.Extension);
        var extState = "ext-state-full";

        // Step 1: ext-connect — registers auth state and redirects to provider
        var connectResponse = await web.Client.GetAsync(
            $"/api/v1/auth/ext-connect?provider=test&state={Uri.EscapeDataString(extState)}",
            HttpCompletionOption.ResponseHeadersRead);

        // Step 2: extract the internal state from the redirect URL
        var providerUrl = connectResponse.Headers.Location!.ToString();
        var qs = System.Web.HttpUtility.ParseQueryString(new Uri(providerUrl).Query);
        var internalState = qs["state"]!;

        // Step 3: callback — completes the OAuth flow and writes tokens to auth state
        await web.Client.GetAsync(
            $"/api/v1/auth/callback?code=any&state={Uri.EscapeDataString(internalState)}",
            HttpCompletionOption.ResponseHeadersRead);

        // Step 4: exchange — extension polls and gets tokens
        var exchangeResponse = await web.Client.GetAsync(
            $"/api/v1/auth/exchange?state={Uri.EscapeDataString(extState)}");

        Assert.Equal(System.Net.HttpStatusCode.OK, exchangeResponse.StatusCode);
        var json = await exchangeResponse.Content.ReadFromJsonAsync<JsonElement>();
        Assert.NotEmpty(json.GetProperty("accessToken").GetString()!);
        Assert.NotEmpty(json.GetProperty("refreshToken").GetString()!);

        // Step 5: state is cleaned up — second exchange returns 404
        var exchangeAgain = await web.Client.GetAsync(
            $"/api/v1/auth/exchange?state={Uri.EscapeDataString(extState)}");
        Assert.Equal(System.Net.HttpStatusCode.NotFound, exchangeAgain.StatusCode);
    }
}
