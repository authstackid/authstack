# Codesense.AuthKit

A plug-and-play OAuth 2.0 library for ASP.NET Core Minimal API applications. Provides ready-made login/callback/refresh/logout endpoints with support for Google, Microsoft, and GitHub as identity providers. Persists users and sessions either in DynamoDB or in-memory (for testing).

## Features

- OAuth 2.0 sign-in via **Google**, **Microsoft**, and **GitHub**
- Two auth flows: **Web** (SPA redirect) and **Extension** (browser extension polling)
- JWT access tokens + opaque refresh tokens
- Pluggable storage: **DynamoDB** or **in-memory**
- Lifecycle hooks (`IAuthHooks`) for post-sign-in side effects
- Fluent setup via `AddCodesenseOAuth()`

## Requirements

- .NET 9.0
- ASP.NET Core (Minimal API)

## Installation

Add the project reference or NuGet package to your application:

```xml
<ProjectReference Include="../Codesense.AuthKit/Codesense.AuthKit.csproj" />
```

## Configuration

Add the following section to `appsettings.json`:

```json
{
  "CodesenseOAuth": {
    "JwtSecret": "your-secret-key-at-least-32-chars",
    "JwtIssuer": "https://api.example.com",
    "AccessTokenMinutes": 15,
    "RefreshTokenDays": 30,
    "CallbackBaseUrl": "https://api.example.com",
    "FrontendUrl": "https://app.example.com",
    "Flows": "Web",
    "Google": {
      "ClientId": "your-google-client-id",
      "ClientSecret": "your-google-client-secret"
    },
    "Microsoft": {
      "ClientId": "your-microsoft-client-id",
      "ClientSecret": "your-microsoft-client-secret"
    },
    "GitHub": {
      "ClientId": "your-github-client-id",
      "ClientSecret": "your-github-client-secret"
    }
  }
}
```

Only configure the providers you want to use — unconfigured providers are not registered.

`Flows` accepts `Web`, `Extension`, or `Web, Extension` (flags).

## Setup

### Program.cs — DynamoDB storage

```csharp
builder.Services
    .AddCodesenseOAuth(builder.Configuration)
    .AddDynamoStores(o => o.TablePrefix = "myapp-");

// ...

app.MapOAuthRoutes(); // default prefix: api/v1/auth
```

### Program.cs — in-memory storage (testing)

```csharp
builder.Services
    .AddCodesenseOAuth(builder.Configuration)
    .AddInMemoryStores();
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/v1/auth/login?provider=google` | Redirects to the provider's OAuth consent screen |
| `GET` | `/api/v1/auth/callback` | OAuth callback — exchanges code for tokens and redirects to frontend |
| `POST` | `/api/v1/auth/refresh` | Rotates a refresh token and returns new access + refresh tokens |
| `POST` | `/api/v1/auth/logout` | Invalidates a refresh token / session |
| `GET` | `/api/v1/auth/ext-connect` | *(Extension flow)* Starts OAuth from a browser extension |
| `GET` | `/api/v1/auth/exchange` | *(Extension flow)* Polls until OAuth completes, then returns tokens |

The route prefix can be changed:

```csharp
app.MapOAuthRoutes(prefix: "auth");
```

## Lifecycle hooks

Implement `IAuthHooks` to run custom logic after a user signs in (e.g. provisioning an account):

```csharp
public class MyAuthHooks : IAuthHooks
{
    public async Task OnSignedInAsync(User user, bool isNew)
    {
        if (isNew)
            await CreateAccountForNewUserAsync(user);
    }
}
```

Register via the builder:

```csharp
builder.Services
    .AddCodesenseOAuth(builder.Configuration)
    .AddDynamoStores(o => o.TablePrefix = "myapp-")
    .WithHooks<MyAuthHooks>();
```

## Web flow — how tokens reach the SPA

After a successful callback the user is redirected to:

```
{FrontendUrl}/#/auth/callback?accessToken=<jwt>&refreshToken=<opaque>
```

Your SPA reads the tokens from the URL fragment and stores them (e.g. in memory or `sessionStorage`). Use the access token as a `Bearer` token in API requests, and call `/refresh` before it expires.

## Extension flow

Designed for browser extensions that cannot handle redirects directly:

1. Extension generates a unique `state` value and opens `GET /ext-connect?provider=google&state=<state>` in a browser tab.
2. The user completes the OAuth consent in the browser.
3. The extension polls `GET /exchange?state=<state>` until it receives `200 OK` with `{ accessToken, refreshToken }`.

## Rate limiting

Codesense.AuthKit does not enforce rate limits itself — the appropriate limits depend on your infrastructure, traffic patterns, and threat model. Apply rate limiting in the consuming application using ASP.NET Core's built-in middleware:

```csharp
// Program.cs
builder.Services.AddRateLimiter(options =>
{
    options.AddPolicy("oauth", httpContext =>
        RateLimitPartition.GetSlidingWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "anon",
            _ => new SlidingWindowRateLimiterOptions
            {
                PermitLimit = 20,
                Window = TimeSpan.FromMinutes(1),
                SegmentsPerWindow = 4
            }));
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
});

// ...

app.UseRateLimiter();
app.MapOAuthRoutes().RequireRateLimiting("oauth");
```

## Running tests

```bash
dotnet test
```

## License

MIT
