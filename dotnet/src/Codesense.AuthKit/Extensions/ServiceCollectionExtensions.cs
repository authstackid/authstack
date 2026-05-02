using Codesense.AuthKit.Configuration;
using Codesense.AuthKit.Hooks;
using Codesense.AuthKit.Providers;
using Codesense.AuthKit.Providers.GitHub;
using Codesense.AuthKit.Providers.Google;
using Codesense.AuthKit.Providers.Microsoft;
using Codesense.AuthKit.Services;
using Codesense.AuthKit.Storage;
using Codesense.AuthKit.Storage.Dynamo;
using Codesense.AuthKit.Storage.InMemory;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Codesense.AuthKit.Extensions;

public static class ServiceCollectionExtensions
{
    /// <summary>Registers Codesense.AuthKit services. Chain .AddDynamoStores() or .AddInMemoryStores()
    /// to complete the setup.</summary>
    public static OAuthBuilder AddCodesenseAuthKit(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.Configure<OAuthOptions>(configuration.GetSection(OAuthOptions.SectionName));

        // Fail fast at startup if required options are missing or insecure.
        services.AddSingleton<IValidateOptions<OAuthOptions>, OAuthOptionsValidator>();
        services.AddOptions<OAuthOptions>().ValidateOnStart();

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
            // Singleton so the ConfigurationManager<OpenIdConnectConfiguration> (and its JWKS cache)
            // survives across requests. All dependencies (IHttpClientFactory, IOptions, ILogger) support
            // singleton lifetime.
            services.AddSingleton<IOAuthProvider, MicrosoftOAuthProvider>();
        if (opts.GitHub.IsConfigured)
            services.AddScoped<IOAuthProvider, GitHubOAuthProvider>();

        // Default no-op hooks — overridden by WithHooks<T>()
        services.AddScoped<IAuthHooks, NullAuthHooks>();

        return new OAuthBuilder(services);
    }

    /// <summary>Adds DynamoDB-backed storage. Configures table prefix from the provided action.
    /// DynamoDB stores are registered as singletons because they are stateless wrappers around
    /// the DynamoDB client — consistent with InMemory stores and independent of the request scope.</summary>
    public static OAuthBuilder AddDynamoStores(
        this OAuthBuilder builder,
        Action<DynamoOptions> configure)
    {
        builder.Services.Configure(configure);
        builder.Services.AddSingleton<DynamoAuthDb>();
        builder.Services.AddSingleton<IUserStore, DynamoUserStore>();
        builder.Services.AddSingleton<ISessionStore, DynamoSessionStore>();

        // IAuthStateStore is required for both the web nonce-exchange flow and the extension flow
        builder.Services.AddSingleton<IAuthStateStore, DynamoAuthStateStore>();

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
