# AuthStack

AuthStack is a library for sign-in integration, handling sign-in events and actions.

AuthStack runs in your infrastructure. Users and sessions are kept in the store you choose:
DynamoDB, EF Core, Redis, in memory for testing, or your own.

You own your user records, and passwords are never stored.\
There is no hosted service: sign-in runs in your backend.

## Sign-in methods

| Method | What the person does |
|---|---|
| GitHub, Google, Microsoft | Chooses the provider and approves it there |
| OpenID Connect providers | The same, for the provider you configure |
| SAML single sign-on | Signs in at their company's identity provider, such as Okta or Entra ID |
| Magic link | Enters an email address and opens the link sent to it |
| Passkey | Signs in another way first, adds a passkey, then signs in with it on their device |

## Sign-in events

AuthStack runs each sign-in, keeps the users and sessions, and calls your hooks with each event. Your app decides which events it handles.

| Event | Hook |
|---|---|
| A person signed in, or signed up | `OnSignedInAsync` |
| A person signed out | `OnSignedOutAsync` |
| An admin locked a user | `OnUserLockedAsync` |
| An admin unlocked a user | `OnUserUnlockedAsync` |

## Sign-in actions

AuthStack serves the endpoints the components call and makes the calls to the identity provider.

| Your app needs to | Action |
|---|---|
| Let a person sign in with a provider, a magic link or a passkey | Start a sign-in |
| Confirm a first-time person's name after a provider sign-in | Register |
| Keep the person signed in across page loads | Refresh the session |
| End the session | Sign out |
| Let a person add, rename and remove their passkeys | Manage passkeys |
| Stop an account from signing in, from the admin area or your own code | Lock a user |

## How it works

Configure AuthStack in your backend and add its web components to your app UI.

```
Browser                    Your backend                      Provider
-------                    ------------                      --------
<authstack-sign-in>    ->  AuthStack  ----------------->     OAuth / OIDC / SAML
                       <-  AuthStack  <-----------------     callback
<authstack-callback>   ->  AuthStack
<authstack-register>   ->  AuthStack
authManager            ->  AuthStack
your API calls         ->  your routes

                           your hooks   <-  AuthStack
```

The sign-in button sends the browser to the provider through your backend. The provider sends it back, AuthStack
checks the result and returns the browser to your callback route, where the callback component trades a one-time
nonce for a session.

The session is a rotating HttpOnly cookie, which only the backend reads. The access token is a JWT your own routes
check with `AddAuthStackJwtBearer()`.

## Contract

The endpoints the web components call and the sign-in redirects are defined in [`spec/`](spec), as OpenAPI. Both
packages below are built to it, and the web components work with any backend that is.

## Packages

### AuthStack for ASP.NET Core

[github.com/authstackid/authstack-dotnet](https://github.com/authstackid/authstack-dotnet)  -  NuGet package `AuthStack`  -  .NET 10

The settings go in `appsettings.json`, under `AuthStack`:

```json
{
  "AuthStack": {
    "JwtSecret": "…",
    "JwtIssuer": "https://your.app",
    "BackendUrl": "https://your.app",
    "FrontendUrl": "https://your.app",
    "Providers": {
      "github": { "Type": "oauth", "ClientId": "…", "ClientSecret": "…" }
    }
  }
}
```

`JwtSecret` is a long random secret of your own, at least 32 characters,
such as `openssl rand -base64 32`. `BackendUrl` is this app's origin: the
callback address you register with each OAuth or OIDC provider is
`{BackendUrl}/authstack/oauth/callback`, and with a SAML identity provider
`{BackendUrl}/authstack/saml/{id}/callback`. `FrontendUrl` is where the web
components run, and it is also the CORS allowed origin, so it must match the
browser's origin exactly: scheme, host and port. When set, both are absolute
`http` or `https` URLs with no query or fragment, and the app refuses to
start with anything else. A trailing slash is trimmed; your own CORS policy
reads `FrontendUrl` as written, so trim it there too.

Register the stores, the hooks and the routes:

```csharp
using AuthStack.Endpoints;    // MapOAuthRoutes
using AuthStack.Extensions;   // AddAuthStack and the calls on it

builder.Services
    .AddAuthStack(builder.Configuration)   // reads the AuthStack section
    .AddDynamoStores(o => o.TablePrefix = "myapp-")
    .WithHooks<AppAuthHooks>();

app.MapOAuthRoutes("authstack");   // mounts /authstack/*
```

`IAuthStackHooks` has one method for each event above. This one is where your app creates its own record for a new
user:

```csharp
using AuthStack.Hooks;    // IAuthStackHooks
using AuthStack.Models;   // AuthStackUser, AuthStackResult

public sealed class AppAuthHooks : IAuthStackHooks
{
    public Task<AuthStackResult> OnSignedInAsync(AuthStackUser user, string provider, bool isNew)
    {
        // user.UserId is the stable id for this person. isNew: create your app's own record for them here.
        return Task.FromResult(AuthStackResult.Default());
    }

    // OnSignedOutAsync, OnUserLockedAsync and OnUserUnlockedAsync are required too; they can return Task.CompletedTask.
}
```

Your own routes check the access token with the scheme AuthStack sets up:

```csharp
using System.Security.Claims;
using AuthStack.Extensions;   // AddAuthStackJwtBearer

builder.Services.AddAuthentication().AddAuthStackJwtBearer();   // key, issuer and audience from the AuthStack section
builder.Services.AddAuthorization();

app.MapGet("/api/me", (ClaimsPrincipal user) => user.FindFirst("sub")?.Value).RequireAuthorization();
```

### AuthStack Web Components

[github.com/authstackid/authstack-ui](https://github.com/authstackid/authstack-ui)  -  npm package `@authstackid/authstack-ui`

Call `configure()` once when the app starts, then `authManager.refreshTokens()` to sign the person back in from their
session cookie after a page load:

```ts
import { configure, authManager } from '@authstackid/authstack-ui';

configure({
    baseUrl: '/authstack',   // the prefix you gave MapOAuthRoutes
    mode: 'spa',
    redirects: { signedIn: '/', register: '/register', registered: '/' },
    signInItems: [
        { id: 'github', label: 'Continue with GitHub' },
        { id: 'passkey' },
        { type: 'divider', label: 'or' },
        { id: 'magic-link', submitLabel: 'Send sign-in link' },
    ],
});

void authManager.refreshTokens().catch(() => {});
```

Each item needs its provider in `Providers`: `passkey` takes a
`RelyingPartyId`, and `magic-link` an email sender. A `passkey` goes beside
`magic-link` or an OAuth, OIDC or SAML provider, and the backend refuses to
start with passkeys alone. With a `magic-link` item, the link's email field
also offers the device's passkeys in its autofill.

In development, proxy `/authstack` to the backend. Without it the browser never reaches the API, and the session
isn't restored on page load.

To call your own API, use `createAuthenticatedFetch()` in place of `fetch`. It sends the access token as a bearer
header, and refreshes it once if the API answers 401:

```ts
import { createAuthenticatedFetch } from '@authstackid/authstack-ui';

const apiFetch = createAuthenticatedFetch();
const me = await apiFetch('/api/me');
```

#### Signing in

On your sign-in route, one `<authstack-sign-in>`. It draws one button or form per item in `signInItems`:

```html
<authstack-sign-in></authstack-sign-in>
```

| Attribute | |
|---|---|
| `no-redirect` | Does not send an already signed-in person on to `redirects.signedIn`, and the passkey sign-in it draws for a `passkey` item does not navigate after signing the person in, from its button or from the email field's autofill. Use it when your own code does that |

#### The callback and registration routes

The sign-in passes through two routes of your app. The callback is the one the backend sends the browser to after
every sign-in, and it shows the wording for a failed one. The registration route is where a first-time person
signing in with a provider confirms their name before the session is created:

```html
<authstack-callback></authstack-callback>   <!-- /auth/callback -->
<authstack-register></authstack-register>   <!-- the route in redirects.register -->
```

#### Managing

In the person's account settings, once they have signed in:

```html
<authstack-passkey-register label="Add a passkey"></authstack-passkey-register>
<authstack-device-manager></authstack-device-manager>
```

| Element | |
|---|---|
| `<authstack-passkey-register>` | Adds a passkey to the signed-in account |
| `<authstack-device-manager>` | Lists their passkeys, with rename and remove. Removing one signs out every device it signed in |

## Admin area

An opt-in page for your staff, embedded in the ASP.NET Core package and served by the same
`MapOAuthRoutes("authstack")` at `/authstack/admin`. It answers the questions a sign-in library can't otherwise
answer: who has signed up and signed in, and the sessions and lock state of one account.

```csharp
builder.Services
    .AddAuthStack(builder.Configuration)
    .AddDynamoStores(o => o.TablePrefix = "myapp-")
    .AddAdmin(admin => admin.AllowAccess(context => ValueTask.FromResult(IsStaff(context.User))));   // required: who may open it
```

| Page | Shows |
|---|---|
| Dashboard | Total users, active users for a period you choose, and locked users |
| Users | The newest first, with a search for an exact email address or user id |
| A user | Their profile, the providers they have signed in with, their active sessions (each with a Revoke button), and what admins did to them; lock or unlock them |
| Config | The providers this app has set up, with client ids and a fingerprint of each client secret (never the secret), and the session and token settings |
| SAML | Every SAML provider, with the values to give its identity provider and its recent sign-in attempts; add one there, and edit or turn off those added there |

`AllowAccess` is the only gate, run on every call the page makes: never "any signed-in user", since it lists every
user. Without it, nothing is mapped. `<authstack-admin-open>` is a button that opens the page from your own admin.

## Docs

[authstack.id/docs](https://authstack.id/docs/)

---

Licensed under the AuthStack License. See [LICENSE](LICENSE) for full terms.