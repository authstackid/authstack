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
- JWT access tokens + opaque refresh tokens with rotation
- HttpOnly cookie refresh tokens (opt-in) or JSON body (default)
- History API and hash-based SPA routing support (configurable)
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
    "UseHashCallback": false,
    "UseRefreshCookies": false,
    "RefreshCookieName": "auth_rt",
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

#### Configuration reference

| Option | Type | Default | Description |
|---|---|---|---|
| `JwtSecret` | string | — | Secret key used to sign JWT access tokens (min 32 chars) |
| `JwtIssuer` | string | — | `iss` claim in issued JWTs |
| `JwtAudience` | string | `""` | `aud` claim in issued JWTs. Leave empty to omit. |
| `AccessTokenMinutes` | int | `15` | Access token lifetime in minutes |
| `RefreshTokenDays` | int | `30` | Refresh token (session) lifetime in days. Sliding window — each refresh extends the expiry. |
| `Flows` | string | `"Web"` | Which auth flows to enable: `Web`, `Extension`, or `Web, Extension` |
| `CallbackBaseUrl` | string | *(derived from request)* | Base URL used to build the OAuth callback URI (e.g. `https://api.example.com`) |
| `FrontendUrl` | string | *(same as CallbackBaseUrl)* | Base URL of the frontend SPA for post-auth redirects |
| `UseHashCallback` | bool | `false` | When `false` (default), redirects to `/auth/callback?nonce=...` for History API SPAs. Set to `true` for hash-routed SPAs (`/#/auth/callback?nonce=...`). |
| `UseRefreshCookies` | bool | `false` | When `true`, the refresh token is issued as an HttpOnly cookie instead of in the JSON response body. The `refreshToken` field is omitted from `/refresh` and `/exchange` responses. |
| `RefreshCookieName` | string | `"auth_rt"` | Name of the HttpOnly refresh token cookie. Only used when `UseRefreshCookies` is `true`. |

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
| `GET` | `/api/v1/auth/callback` | Exchanges the auth code and redirects to the frontend with a one-time nonce |
| `GET` | `/api/v1/auth/exchange?state=<nonce>` | Exchanges the nonce for tokens. Used by the web flow once; polled by the extension flow until complete. |
| `POST` | `/api/v1/auth/refresh` | Rotates the refresh token, returns a new access token (and refresh token if not using cookies) |
| `POST` | `/api/v1/auth/logout` | Invalidates the current session and clears the refresh cookie if applicable |
| `GET` | `/api/v1/auth/ext-connect` | *(Extension flow)* Starts OAuth from a browser extension |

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
- `<oauth-callback-handler>` — zero-UI element that strips the nonce from the URL and exchanges it for tokens. Works with both History API and hash-based routing automatically.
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

// Simple setup — plain string still accepted
store.dispatch(configureAuth('https://api.example.com/api/v1/auth'));

// Or with options
store.dispatch(configureAuth({
    apiBase: 'https://api.example.com/api/v1/auth',
    cookieRefresh: true,   // set to true when backend uses UseRefreshCookies
}));
```

#### `configureAuth` options

| Option | Type | Default | Description |
|---|---|---|---|
| `apiBase` | string | — | Base URL for all auth API calls |
| `cookieRefresh` | bool | `false` | Set to `true` when the backend is configured with `UseRefreshCookies: true`. The refresh token is not stored in Redux state — the browser sends it automatically as an HttpOnly cookie. |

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

Place `<oauth-callback-handler>` on your `/auth/callback` route (or `/#/auth/callback` for hash-routed SPAs). It automatically detects whether the nonce is in the URL search params (History API) or the hash fragment, strips it from the URL before any async work, then exchanges it for tokens.

```html
<oauth-callback-handler
    .store=${store}
    redirect-to="/dashboard">
</oauth-callback-handler>
```

No routing-mode configuration is needed on the frontend — the component adapts to whichever URL format the backend generates based on its `UseHashCallback` setting.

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
4. Server redirects to `{FrontendUrl}/auth/callback?nonce=<one-time-token>` (or `/#/auth/callback?nonce=...` when `UseHashCallback: true`)
5. `<oauth-callback-handler>` strips the nonce from the URL and exchanges it for tokens
6. Tokens are stored in the Redux slice; `createAuthenticatedBaseQuery` handles refresh automatically

### Extension flow

1. Extension generates a unique `state` value and opens `/ext-connect?provider=google&state=<state>` in a browser tab
2. User completes OAuth consent in the browser
3. Extension polls `/exchange?state=<state>` until it receives `{ accessToken, refreshToken }`

---

## Deployment notes

### HttpOnly cookie refresh tokens

When `UseRefreshCookies: true`, the refresh token is scoped to the `/api/v1/auth/refresh` path only. For this to work correctly:

- The UI and API must share the same origin (same domain via a reverse proxy or CDN)
- All fetch calls must include `credentials: 'include'`
- The frontend `configureAuth` call must set `cookieRefresh: true`

The access token is still returned in the JSON response body and stored in Redux (in-memory). Only the long-lived refresh token moves to the cookie.

### History API routing and CloudFront / CDN

When using History API routing (`UseHashCallback: false`), the CDN or server must serve `index.html` for all non-API paths so that deep links and post-OAuth redirects to `/auth/callback` load the SPA. In CloudFront, configure a custom error response: `404 → /index.html, 200`.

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
