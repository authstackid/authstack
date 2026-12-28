# Developing AuthStack

For people working on AuthStack itself. Using it in an app is in [README.md](README.md).

## Repositories

| Repo | Visibility | Purpose |
|------|------------|---------|
| `authstackid/authstack` | Public | This repo — the OpenAPI spec in `spec/` (the endpoint contract between `authstack-ui` and any backend), design docs, local dev environment |
| `authstackid/authstack-ui` | Public | npm package source: `@authstackid/authstack-ui` |
| `authstackid/authstack-dotnet` | Public | NuGet package source: `AuthStackId.AuthStack` |
| `authstackid/authstack-cli` | Private | CLI for verifying a backend's configuration |
| `authstackid/authstack-demo` | Private | Reference app — clone, configure, get working auth |
| `authstackid/pages` | Public | The authstack.id site: home page (`www`) and docs (`docs-site`) |

## Repository structure

```
authstack/                      ← this repo
├── run.mjs                     ← development commands; `node run.mjs` lists them
├── spec/                       ← the endpoint contract: openapi.yaml, the npm package @authstackid/authstack-spec
└── repos/                      ← gitignored — the other AuthStack repos, each cloned under its GitHub name
    ├── authstack-ui/           ← authstackid/authstack-ui
    ├── authstack-dotnet/       ← authstackid/authstack-dotnet
    ├── authstack-cli/          ← authstackid/authstack-cli
    ├── authstack-demo/         ← authstackid/authstack-demo, references the SDKs via local paths
    └── authstack-pages/        ← authstackid/pages, the authstack.id site
```

`repos/` is gitignored. The demo references the SDKs next to it via local paths — no publish step needed during development. When the SDKs stabilize, any app can consume the published packages instead.

## Local development setup

### 1. Clone the repos into `repos/`

```bash
git clone https://github.com/authstackid/authstack-ui repos/authstack-ui
git clone https://github.com/authstackid/authstack-dotnet repos/authstack-dotnet
git clone https://github.com/authstackid/authstack-cli repos/authstack-cli
git clone https://github.com/authstackid/authstack-demo repos/authstack-demo
git clone https://github.com/authstackid/pages repos/authstack-pages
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

To see what a license key changes, make one with `node run.mjs license key [community|professional|enterprise]`. It
prints a key signed with a keypair it keeps in `var/`. A Community key works until its date; a Professional or Enterprise
key carries the end of its term, and works on every build released by then, and a local build is released the day it is
built. `--days <n>` sets the date or the term's end, and `--expired` puts it in the past. Put the key in the demo's
`appsettings.local.json` as `AuthStack:LicenseKey`. A build trusts only the public keys compiled into it, so
`node run.mjs demo dev` builds the demo to trust that keypair once it exists, and no published package does.

## Endpoint contract

The contract between `authstack-ui` and any backend lives in [`spec/`](spec) as an OpenAPI spec (`openapi.yaml`), packaged for npm as `@authstackid/authstack-spec`. Any backend that satisfies it is fully compatible with `authstack-ui`.

Consuming apps never interact with the spec directly — they install the published SDKs, which follow it.

**Changing the contract.** authstack-dotnet's tests check every response
and every route against `openapi.yaml`, at the commit pinned as
`AUTHSTACK_SPEC_REF` in its `.github/workflows/ci.yml`. Merge a change to
the spec here first. Then, in the authstack-dotnet PR that changes the code
to match, move that pin to the new commit. A weekly run there tests against
this repo's `main`, and fails while the two differ.
