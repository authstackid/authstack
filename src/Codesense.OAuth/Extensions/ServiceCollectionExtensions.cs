using Codesense.OAuth.Configuration;
using Codesense.OAuth.Hooks;
using Codesense.OAuth.Providers;
using Codesense.OAuth.Providers.GitHub;
using Codesense.OAuth.Providers.Google;
using Codesense.OAuth.Providers.Microsoft;
using Codesense.OAuth.Services;
using Codesense.OAuth.Storage;
using Codesense.OAuth.Storage.Dynamo;
using Codesense.OAuth.Storage.InMemory;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Codesense.OAuth.Extensions;

public static class ServiceCollectionExtensions
{
    /// <summary>Registers Codesense.OAuth services. Chain .AddDynamoStores() or .AddInMemoryStores()
    /// to complete the setup.</summary>
    public static OAuthBuilder AddCodesenseOAuth(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.Configure<OAuthOptions>(configuration.GetSection(OAuthOptions.SectionName));

        services.AddScoped<IAuthService, AuthService>();
        services.AddHttpClient();

        // Eagerly bind options to determine which providers are configured.
        // Each configured provider is registered as IOAuthProvider so DI collects
        // them all into IEnumerable<IOAuthProvider> — test providers can be added
        // via services.AddScoped<IOAuthProvider, MyTestProvider>().
        var opts = new OAuthOptions();
        configuration.GetSection(OAuthOptions.SectionName).Bind(opts);

        if (opts.Google.IsConfigured)
            services.AddScoped<IOAuthProvider, GoogleOAuthProvider>();
        if (opts.Microsoft.IsConfigured)
            services.AddScoped<IOAuthProvider, MicrosoftOAuthProvider>();
        if (opts.GitHub.IsConfigured)
            services.AddScoped<IOAuthProvider, GitHubOAuthProvider>();

        // Default no-op hooks — overridden by WithHooks<T>()
        services.AddScoped<IAuthHooks, NullAuthHooks>();

        return new OAuthBuilder(services);
    }

    /// <summary>Adds DynamoDB-backed storage. Configures table prefix from the provided action.</summary>
    public static OAuthBuilder AddDynamoStores(
        this OAuthBuilder builder,
        Action<DynamoOptions> configure)
    {
        builder.Services.Configure(configure);
        builder.Services.AddScoped<DynamoAuthDb>();
        builder.Services.AddScoped<IUserStore, DynamoUserStore>();
        builder.Services.AddScoped<ISessionStore, DynamoSessionStore>();

        // Only register IAuthStateStore if extension flow is enabled
        builder.Services.AddScoped<IAuthStateStore>(sp =>
        {
            var opts = sp.GetRequiredService<Microsoft.Extensions.Options.IOptions<OAuthOptions>>().Value;
            if (!opts.Flows.HasFlag(AuthFlows.Extension))
                throw new InvalidOperationException(
                    "IAuthStateStore was resolved but AuthFlows.Extension is not enabled.");
            return new DynamoAuthStateStore(sp.GetRequiredService<DynamoAuthDb>());
        });

        return builder;
    }

    /// <summary>Adds in-memory storage — suitable for testing only.</summary>
    public static OAuthBuilder AddInMemoryStores(this OAuthBuilder builder)
    {
        builder.Services.AddSingleton<IUserStore, InMemoryUserStore>();
        builder.Services.AddSingleton<ISessionStore, InMemorySessionStore>();
        builder.Services.AddSingleton<IAuthStateStore, InMemoryAuthStateStore>();
        return builder;
    }
}
