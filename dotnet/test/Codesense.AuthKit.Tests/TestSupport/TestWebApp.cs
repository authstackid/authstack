using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Endpoints;
using Codesense.AuthKit.Extensions;
using Codesense.AuthKit.Hooks;
using Codesense.AuthKit.Providers;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace Codesense.AuthKit.Tests.TestSupport;

/// <summary>Builds an in-memory ASP.NET Core test host with Codesense.AuthKit configured.</summary>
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
        bool includeTestProvider = true,
        bool useHashCallback = false)
    {
        var hooks = new TestAuthHooks();
        var provider = new TestOAuthProvider();

        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["CodesenseAuthKit:JwtSecret"] = "test-secret-must-be-at-least-32-chars!!",
                ["CodesenseAuthKit:JwtIssuer"] = "test-issuer",
                ["CodesenseAuthKit:AccessTokenMinutes"] = "15",
                ["CodesenseAuthKit:RefreshTokenDays"] = "30",
                ["CodesenseAuthKit:Flows"] = flows.ToString(),
                ["CodesenseAuthKit:FrontendUrl"] = "http://localhost:5173",
                ["CodesenseAuthKit:UseHashCallback"] = useHashCallback ? "true" : "false",
                ["Logging:LogLevel:Default"] = "None",
            })
            .Build();

        var builder = WebApplication.CreateBuilder();
        builder.WebHost.UseTestServer();
        builder.Configuration.AddConfiguration(config);
        builder.Logging.ClearProviders();
        builder.Logging.SetMinimumLevel(LogLevel.None);

        builder.Services
            .AddCodesenseAuthKit(builder.Configuration)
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
