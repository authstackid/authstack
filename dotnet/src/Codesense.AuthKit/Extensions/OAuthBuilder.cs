using Codesense.AuthKit.Hooks;
using Microsoft.Extensions.DependencyInjection;

namespace Codesense.AuthKit.Extensions;

/// <summary>Fluent builder returned by AddCodesenseAuthKit() for chaining storage and hook registration.</summary>
public class OAuthBuilder(IServiceCollection services)
{
    public IServiceCollection Services { get; } = services;

    public OAuthBuilder WithHooks<T>() where T : class, IAuthHooks
    {
        Services.AddScoped<IAuthHooks, T>();
        return this;
    }
}
