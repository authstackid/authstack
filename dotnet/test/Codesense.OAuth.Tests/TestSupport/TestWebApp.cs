using Codesense.OAuth.Configuration;
using Codesense.OAuth.Endpoints;
using Codesense.OAuth.Extensions;
using Codesense.OAuth.Hooks;
using Codesense.OAuth.Providers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Codesense.OAuth.Tests.TestSupport;

/// <summary>Builds an in-memory ASP.NET Core test host with Codesense.OAuth configured.</summary>
public class TestWebApp : IAsyncDisposable
{
    private readonly WebApplication _app;

    public HttpClient Client { get; }

    /// <summary>Shared hooks instance — registered as singleton so all scopes share it.</summary>
    public TestAuthHooks Hooks { get; }

    /// <summary>Shared provider instance — registered as singleton so tests can configure it.</summary>
    public TestOAuthProvider Provider { get; }

    private TestWebApp(WebApplication app, HttpClient client, TestAuthHooks hooks, TestOAuthProvider provider)
    {
        _app = app;
        Client = client;
        Hooks = hooks;
        Provider = provider;
    }

    public static async Task<TestWebApp> CreateAsync(
        AuthFlows flows = AuthFlows.Web,
        bool includeTestProvider = true)
    {
        var hooks = new TestAuthHooks();
        var provider = new TestOAuthProvider();

        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["CodesenseOAuth:JwtSecret"] = "test-secret-must-be-at-least-32-chars!!",
                ["CodesenseOAuth:JwtIssuer"] = "test-issuer",
                ["CodesenseOAuth:AccessTokenMinutes"] = "15",
                ["CodesenseOAuth:RefreshTokenDays"] = "30",
                ["CodesenseOAuth:Flows"] = flows.ToString(),
                ["CodesenseOAuth:FrontendUrl"] = "http://localhost:5173"
            })
            .Build();

        var builder = WebApplication.CreateBuilder();
        builder.WebHost.UseTestServer();
        builder.Configuration.AddConfiguration(config);

        builder.Services
            .AddCodesenseOAuth(builder.Configuration)
            .AddInMemoryStores();

        // Override NullAuthHooks with our singleton so all scopes share it
        builder.Services.AddSingleton<IAuthHooks>(hooks);

        if (includeTestProvider)
            builder.Services.AddSingleton<IOAuthProvider>(provider);

        var app = builder.Build();
        app.MapOAuthRoutes();
        await app.StartAsync();

        var client = app.GetTestClient();
        return new TestWebApp(app, client, hooks, provider);
    }

    public IServiceScope GetServiceScope() => _app.Services.CreateScope();

    public async ValueTask DisposeAsync()
    {
        Client.Dispose();
        await _app.StopAsync();
        await _app.DisposeAsync();
    }
}
