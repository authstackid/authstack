using Microsoft.Extensions.Options;

namespace Codesense.AuthKit.Configuration;

public sealed class OAuthOptionsValidator : IValidateOptions<OAuthOptions>
{
    public ValidateOptionsResult Validate(string? name, OAuthOptions options)
    {
        var errors = new List<string>();

        if (string.IsNullOrWhiteSpace(options.JwtSecret) || options.JwtSecret.Length < 32)
            errors.Add(
                "OAuthOptions.JwtSecret must be at least 32 characters. " +
                "Use a strong random value — never a human-readable passphrase.");

        if (string.IsNullOrWhiteSpace(options.JwtIssuer))
            errors.Add("OAuthOptions.JwtIssuer must not be empty.");

        // At least one explicit base URL is required to prevent open redirect via a
        // spoofed Host header.  Without this, BuildFrontendBase would fall back to
        // request.Host which an attacker can control.
        if (string.IsNullOrWhiteSpace(options.FrontendUrl) && string.IsNullOrWhiteSpace(options.CallbackBaseUrl))
            errors.Add(
                "Either OAuthOptions.FrontendUrl or OAuthOptions.CallbackBaseUrl must be configured. " +
                "Without an explicit base URL the callback redirect falls back to the incoming " +
                "Host header, which is spoofable and can lead to an open-redirect vulnerability.");

        return errors.Count > 0
            ? ValidateOptionsResult.Fail(errors)
            : ValidateOptionsResult.Success;
    }
}
