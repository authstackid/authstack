# auth-kit

**auth-kit** is a full-stack OAuth 2.0 authentication kit consisting of two packages that work together:

| Package | Description |
|---|---|
| `Codesense.AuthKit` (.NET) | Server-side OAuth 2.0 middleware for ASP.NET Core Minimal API — handles provider redirects, token exchange, session management, and exposes REST endpoints |
| `@codesensedev/auth-kit` (npm) | Lit web components and a Redux auth slice for the browser — sign-in button, callback handler, token refresh, and an RTK Query base query with automatic token injection |

Supported identity providers: **Google**, **Microsoft**, **GitHub**.

---

## Packages

### `Codesense.AuthKit` — .NET

#### Features

- OAuth 2.0 sign-in via **Google**, **Microsoft**, and **GitHub**
- Two auth flows: **Web** (SPA redirect) and **Extension** (browser extension polling)
- JWT access tokens + opaque refresh tokens
- Pluggable storage: **DynamoDB** or **in-memory**
- Lifecycle hooks (`IAuthHooks`) for post-sign-in side effects (e.g. account provisioning)
- Fluent setup via `AddCodesenseAuthKit()`

#### Requirements

- .NET 9.0
- ASP.NET Core (Minimal API)

#### Installation

```powershell
dotnet add package Codesense.AuthKit
```

#### Configuration

```json
{
  "CodesenseAuthKit": {
    "JwtSecret": "your-secret-key-at-least-32-chars",
    "JwtIssuer": "https://api.example.com",
    "AccessTokenMinutes": 15,
    "RefreshTokenDays": 30,
    "CallbackBaseUrl": "https://api.example.com",
    "FrontendUrl": "https://app.example.com",
    "Flows": "Web",
    "Google": {
      "ClientId": "...",
      "ClientSecret": "..."
    },
    "Microsoft": {
      "ClientId": "...",
      "ClientSecret": "..."
    },
    "GitHub": {
      "ClientId": "...",
      "ClientSecret": "..."
    }
  }
}
```

Only configure the providers you want — unconfigured providers are not registered. `Flows` accepts `Web`, `Extension`, or `Web, Extension`.

#### Setup

```csharp
// DynamoDB storage
builder.Services
    .AddCodesenseAuthKit(builder.Configuration)
    .AddDynamoStores(o => o.TablePrefix = "myapp-");

// In-memory storage (testing / local dev)
builder.Services
    .AddCodesenseAuthKit(builder.Configuration)
    .AddInMemoryStores();

// ...

app.MapOAuthRoutes(); // default prefix: /api/v1/auth
```

#### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/v1/auth/login?provider=google` | Redirects to the provider's OAuth consent screen |
| `GET` | `/api/v1/auth/callback` | Exchanges the auth code for tokens and redirects to the frontend |
| `POST` | `/api/v1/auth/refresh` | Rotates a refresh token, returns new access + refresh tokens |
| `POST` | `/api/v1/auth/logout` | Invalidates the current session |
| `GET` | `/api/v1/auth/ext-connect` | *(Extension flow)* Starts OAuth from a browser extension |
| `GET` | `/api/v1/auth/exchange` | *(Extension flow)* Polls until OAuth completes, then returns tokens |

The route prefix can be changed:

```csharp
app.MapOAuthRoutes(prefix: "auth");
```

#### Lifecycle hooks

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

```csharp
builder.Services
    .AddCodesenseAuthKit(builder.Configuration)
    .AddDynamoStores(o => o.TablePrefix = "myapp-")
    .WithHooks<MyAuthHooks>();
```

#### Rate limiting

Codesense.AuthKit does not enforce rate limits — apply them in the consuming application:

```csharp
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

app.UseRateLimiter();
app.MapOAuthRoutes().RequireRateLimiting("oauth");
```

---

### `@codesensedev/auth-kit` — npm

#### Features

- `<oauth-sign-in-button>` — Lit web component that initiates the OAuth redirect
- `<oauth-callback-handler>` — zero-UI element that strips the nonce from the URL and exchanges it for tokens
- `authReducer` / `authSlice` — Redux slice with `configureAuth`, `refreshTokens`, `logout`, and token selectors
- `createAuthenticatedBaseQuery` — RTK Query base query that injects `Bearer` tokens and handles 401 → refresh → retry automatically

#### Requirements

- Node 20+
- `lit` ≥ 3.0
- `@reduxjs/toolkit` ≥ 2.0

#### Installation

```bash
npm install @codesensedev/auth-kit
```

#### Store setup

```ts
import { configureStore } from '@reduxjs/toolkit';
import { authReducer, configureAuth } from '@codesensedev/auth-kit';

export const store = configureStore({
    reducer: { auth: authReducer },
});

// Call once at app startup
store.dispatch(configureAuth({ apiBase: 'https://api.example.com/api/v1/auth' }));
```

#### Sign-in button

```html
<oauth-sign-in-button
    provider="google"
    label="Sign in with Google"
    api-base="https://api.example.com/api/v1/auth">
    <svg slot="icon">…</svg>
</oauth-sign-in-button>
```

Theming is done entirely via CSS custom properties (`--oauth-btn-bg`, `--oauth-btn-color`, etc.).

#### Callback handler

Place `<oauth-callback-handler>` on your `/#/auth/callback` route. It strips the nonce from the URL hash before any script or navigation history can see it, then exchanges it for tokens:

```html
<oauth-callback-handler
    .store=${store}
    redirect-to="/dashboard">
</oauth-callback-handler>
```

#### RTK Query base query

```ts
import { createApi } from '@reduxjs/toolkit/query';
import { createAuthenticatedBaseQuery } from '@codesensedev/auth-kit';
import { store } from './store';

export const api = createApi({
    baseQuery: createAuthenticatedBaseQuery('https://api.example.com', store),
    endpoints: (builder) => ({
        getProfile: builder.query<Profile, void>({ query: () => '/profile' }),
    }),
});
```

Automatically injects `Authorization: Bearer <token>` on every request. On a `401` it attempts a single token refresh and retries; if refresh fails it dispatches `logout()`.

---

## Auth flows

### Web flow (SPA)

1. User clicks `<oauth-sign-in-button>` → browser navigates to `/login?provider=google`
2. Server redirects to provider consent screen
3. Provider redirects back to `/callback`
4. Server redirects to `{FrontendUrl}/#/auth/callback?nonce=<one-time-token>`
5. `<oauth-callback-handler>` exchanges the nonce for `{ accessToken, refreshToken }`
6. Tokens are stored in the Redux slice; `createAuthenticatedBaseQuery` handles refresh automatically

### Extension flow

1. Extension generates a unique `state` value and opens `/ext-connect?provider=google&state=<state>` in a browser tab
2. User completes OAuth consent in the browser
3. Extension polls `/exchange?state=<state>` until it receives `{ accessToken, refreshToken }`

---

## Running tests

```bash
# .NET
dotnet test

# UI
cd ui && npm test
```

## License

MIT

