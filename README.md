# AuthStack

AuthStack is a self-hosted, full-stack authentication library — backend logic and frontend components that cover authentication end-to-end. Apps bring configuration; AuthStack handles the rest.

It is the integration layer between an identity provider and every app that connects to it. OAuth callback handling, token issuance, nonce exchange, refresh rotation, logout, and the frontend components to wire it all together — all of it ships in AuthStack. Apps stop rebuilding it from scratch.

Supported protocols: **OAuth 2.0 / OIDC**, **SAML 2.0**, **Magic Links**.

---

## Packages

| Package | Repo | Published as | Language |
|---------|------|-------------|----------|
| `authstack-ui` | `codesensedev/authstack-ui` | `@codesense/authstack-ui` (npm) | TypeScript |
| `authstack-dotnet` | `codesensedev/authstack-dotnet` | `Codesense.AuthStack` (NuGet) | C# / .NET |

`authstack-ui` is framework-agnostic — it depends only on the AuthStack endpoint contract, not on the backend language. Any backend that satisfies the contract works with `authstack-ui` unchanged.

---

## Repositories

| Repo | Visibility | Purpose |
|------|------------|---------|
| `codesensedev/authstack` | Private | This repo — design docs, local dev environment |
| `codesensedev/authstack-spec` | Public | OpenAPI spec — the endpoint contract between `authstack-ui` and any backend |
| `codesensedev/authstack-ui` | Public | npm package source |
| `codesensedev/authstack-dotnet` | Public | NuGet package source |
| `codesensedev/authstack-demo` | Public | Reference app — clone, configure, get working auth |

---

## Repository Structure

```
authstack/                      ← this repo
├── src/
│   ├── sdk/
│   │   ├── authstack-ui/       ← gitignored — clone of codesensedev/authstack-ui
│   │   └── authstack-dotnet/   ← gitignored — clone of codesensedev/authstack-dotnet
│   └── demo/                   ← reference app, references SDKs via local paths
└── docs/
```

`src/sdk/` is gitignored. Each SDK is an independent public repo cloned into that folder. The demo references them via local paths — no publish step needed during development. When the SDKs stabilize, any app can consume the published packages instead.

---

## Local Development Setup

### 1. Clone the SDK repos into `src/sdk/`

```bash
git clone https://github.com/codesensedev/authstack-ui src/sdk/authstack-ui
git clone https://github.com/codesensedev/authstack-dotnet src/sdk/authstack-dotnet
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

The contract between `authstack-ui` and any backend lives in `codesensedev/authstack-spec` as an OpenAPI spec (`openapi.yaml`). Any backend that satisfies it is fully compatible with `authstack-ui`.

- **`authstack-ui`** installs `@codesense/authstack-spec` as a dev dependency; `openapi-typescript` generates `src/contract.ts` at build time.
- **`authstack-dotnet`** fetches the spec in CI; an `openapi-diff` step fails the build if the implementation diverges.

Consuming apps never interact with the spec directly — they install the published SDKs, which are already validated against it.

---

## Design Docs

- [AuthStack-redesign.md](AuthStack-redesign.md) — full library design: protocols, models, storage, frontend components, endpoint contract
- [AuthStack-product.md](AuthStack-product.md) — product positioning, pricing, and licensing
