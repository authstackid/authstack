# AuthStack

AuthStack handles the OAuth complexity for you — redirects, callbacks, token exchange, and session management. `AuthStackId.AuthStack` covers the backend for ASP.NET Core, and `@authstackid/authstack-ui` provides ready-to-use sign-in components for the frontend. Configure your providers and sign in. Supports GitHub, Google, Microsoft, or any OIDC compliant IDP.

---

## Packages

| Package | Repo | Published as | Language |
|---------|------|-------------|----------|
| `authstack-ui` | `authstackid/authstack-ui` | `@authstackid/authstack-ui` (npm) | TypeScript |
| `authstack-dotnet` | `authstackid/authstack-dotnet` | `AuthStackId.AuthStack` (NuGet) | C# / .NET |

`authstack-ui` is framework-agnostic — it depends only on the AuthStack endpoint contract, not on the backend language. Any backend that satisfies the contract works with `authstack-ui` unchanged.

---

## Repositories

| Repo | Visibility | Purpose |
|------|------------|---------|
| `authstackid/authstack` | Private | This repo — design docs, local dev environment |
| `authstackid/authstack-spec` | Public | OpenAPI spec — the endpoint contract between `authstack-ui` and any backend |
| `authstackid/authstack-ui` | Public | npm package source |
| `authstackid/authstack-dotnet` | Public | NuGet package source |
| `authstackid/authstack-demo` | Public | Reference app — clone, configure, get working auth |

---

## Repository Structure

```
authstack/                      ← this repo
├── src/
│   ├── sdk/
│   │   ├── authstack-ui/       ← gitignored — clone of authstackid/authstack-ui
│   │   └── authstack-dotnet/   ← gitignored — clone of authstackid/authstack-dotnet
│   └── demo/                   ← reference app, references SDKs via local paths
└── docs/
```

`src/sdk/` is gitignored. Each SDK is an independent public repo cloned into that folder. The demo references them via local paths — no publish step needed during development. When the SDKs stabilize, any app can consume the published packages instead.

---

## Local Development Setup

### 1. Clone the SDK repos into `src/sdk/`

```bash
git clone https://github.com/authstackid/authstack-ui src/sdk/authstack-ui
git clone https://github.com/authstackid/authstack-dotnet src/sdk/authstack-dotnet
```

### 2. Configure the demo

Copy `.env.example` to `.env` inside `src/demo/` and fill in your provider credentials:

```env
LOCAL_SDK=true

Google__ClientId=...
Google__ClientSecret=...
GitHub__ClientId=...
GitHub__ClientSecret=...
```

`LOCAL_SDK=true` activates local path references to the SDK repos. Without it, the demo pulls from the published npm / NuGet packages — useful for testing a release.

### 3. Run the demo

```bash
# Backend
cd src/demo/api && dotnet run

# Frontend
cd src/demo/ui && npm install && npm run dev
```

---

## Endpoint Contract

The contract between `authstack-ui` and any backend lives in `authstackid/authstack-spec` as an OpenAPI spec (`openapi.yaml`). Any backend that satisfies it is fully compatible with `authstack-ui`.

- **`authstack-ui`** installs `@authstackid/authstack-spec` as a dev dependency; `openapi-typescript` generates `src/contract.ts` at build time.
- **`authstack-dotnet`** fetches the spec in CI; an `openapi-diff` step fails the build if the implementation diverges.

Consuming apps never interact with the spec directly — they install the published SDKs, which are already validated against it.

---

## Design Docs

- [AuthStack-redesign.md](AuthStack-redesign.md) — full library design: protocols, models, storage, frontend components, endpoint contract
- [AuthStack-product.md](AuthStack-product.md) — product positioning, pricing, and licensing
