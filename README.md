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
├── run.mjs                     ← development commands; `node run.mjs` lists them
└── repos/                      ← gitignored — the other AuthStack repos, each cloned under its GitHub name
    ├── authstack-spec/         ← authstackid/authstack-spec
    ├── authstack-ui/           ← authstackid/authstack-ui
    ├── authstack-dotnet/       ← authstackid/authstack-dotnet
    ├── authstack-cli/          ← authstackid/authstack-cli
    ├── authstack-demo/         ← authstackid/authstack-demo, references the SDKs via local paths
    └── authstack-pages/        ← the authstack.id site (not a repo yet)
```

`repos/` is gitignored. The demo references the SDKs next to it via local paths — no publish step needed during development. When the SDKs stabilize, any app can consume the published packages instead.

---

## Local Development Setup

### 1. Clone the repos into `repos/`

```bash
git clone https://github.com/authstackid/authstack-spec repos/authstack-spec
git clone https://github.com/authstackid/authstack-ui repos/authstack-ui
git clone https://github.com/authstackid/authstack-dotnet repos/authstack-dotnet
git clone https://github.com/authstackid/authstack-cli repos/authstack-cli
git clone https://github.com/authstackid/authstack-demo repos/authstack-demo
```

### 2. Configure the demo

Follow `repos/authstack-demo/README.md`: create an OAuth app with a provider and put its credentials in the demo's settings.

### 3. Run the demo

```bash
node run.mjs ui install
node run.mjs ui build
node run.mjs demo dev
```

The demo serves `authstack-ui`'s UMD build from `repos/authstack-ui/dist/umd`, so build the UI first.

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
