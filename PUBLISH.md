# Publishing to GitHub Packages

Both the .NET library (`Codesense.AuthKit`) and the UI package (`auth-kit`) are published to the same GitHub repository's private GitHub Packages feed — one as a NuGet package and one as a scoped npm package.

---

## Prerequisites

| Requirement | Details |
|---|---|
| GitHub PAT | Classic token with **`read:packages`** (consumers) and **`write:packages`** + **`delete:packages`** (publishers). Store as repository secret `GITHUB_TOKEN` (automatically available in Actions) or as `PACKAGES_TOKEN` for personal use. |
| .NET 9 SDK | `dotnet --version` ≥ 9.0 |
| Node 20+ | `node --version`, `npm --version` |

---

## 1. .NET — NuGet Package

### 1.1 Add package metadata to the .csproj

Edit `dotnet/src/Codesense.AuthKit/Codesense.AuthKit.csproj` and add inside `<PropertyGroup>`:

```xml
<PackageId>Codesense.AuthKit</PackageId>
<Version>1.0.0</Version>
<Authors>codesensedev</Authors>
<Description>Plug-and-play OAuth 2.0 backend for ASP.NET Core Minimal API. Pairs with the @codesense/auth-kit npm package to deliver end-to-end authentication with GitHub, Google, and Microsoft providers out of the box.</Description>
<RepositoryUrl>https://github.com/codesensedev/auth-kit</RepositoryUrl>
<RepositoryType>git</RepositoryType>
<PackageLicenseExpression>MIT</PackageLicenseExpression>
```

### 1.2 Authenticate locally

Create `dotnet/nuget.config` and commit it. Credentials use environment variable references — no actual secrets are stored in the file:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <add key="github" value="https://nuget.pkg.github.com/codesensedev/index.json" />
  </packageSources>
  <packageSourceCredentials>
    <github>
      <add key="Username" value="codesensedev" />
      <add key="ClearTextPassword" value="%GITHUB_TOKEN%" />
    </github>
  </packageSourceCredentials>
</configuration>
```

Set the environment variable before running dotnet commands:

```powershell
$env:GITHUB_TOKEN = "ghp_..."
```

### 1.3 Build, pack, and push manually

```powershell
cd dotnet

# Build in Release
dotnet build -c Release

# Create the .nupkg
dotnet pack src/Codesense.AuthKit/Codesense.AuthKit.csproj -c Release --no-build -o ./nupkg

# Push to GitHub Packages
dotnet nuget push ./nupkg/Codesense.AuthKit.*.nupkg `
    --source "https://nuget.pkg.github.com/codesensedev/index.json" `
    --api-key $env:GITHUB_TOKEN
```

### 1.4 Consuming the package

Consumers add the source to their own `nuget.config` (with a `read:packages` PAT) and install normally:

```powershell
dotnet add package Codesense.AuthKit
```

---

## 2. UI — npm Package

### 2.1 Scope the package name for GitHub Packages

`ui/package.json` is already configured with the scoped name `@codesense/auth-kit` and the required `publishConfig` pointing to the GitHub Packages registry — no changes needed.

### 2.2 Authenticate locally

Create or update `ui/.npmrc` (do **not** commit tokens — use an environment variable):

```
@codesense:registry=https://npm.pkg.github.com/
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Set the environment variable:

```powershell
$env:GITHUB_TOKEN = "ghp_..."
```

### 2.3 Build and publish manually

```powershell
cd ui

# Install dependencies
npm ci

# Run tests
npm test

# Build distribution
npm run build

# Publish to GitHub Packages
npm publish
```

Subsequent releases: bump `version` in `package.json` before running `npm publish`.

### 2.4 Consuming the package

Consumers add to their own `.npmrc`:

```
@codesense:registry=https://npm.pkg.github.com/
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then install normally:

```bash
npm install @codesense/auth-kit
```

---

## 3. GitHub Actions — Automated Publishing

Create `.github/workflows/publish.yml`. The workflow triggers when a GitHub Release is published.

```yaml
name: Publish packages

on:
  push:
    tags:
      - 'v*.*.*'

jobs:
  publish-nuget:
    name: Publish NuGet
    runs-on: ubuntu-latest
    permissions:
      packages: write
      contents: read
    steps:
      - uses: actions/checkout@v4

      - name: Setup .NET
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: '9.x'

      - name: Build
        run: dotnet build dotnet/src/Codesense.AuthKit/Codesense.AuthKit.csproj -c Release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Pack
        run: |
          VERSION="${{ github.ref_name }}"
          VERSION="${VERSION#v}"
          dotnet pack dotnet/src/Codesense.AuthKit/Codesense.AuthKit.csproj \
            -c Release --no-build \
            /p:Version=$VERSION \
            -o dotnet/nupkg

      - name: Push
        run: |
          dotnet nuget push dotnet/nupkg/Codesense.AuthKit.*.nupkg \
            --source "https://nuget.pkg.github.com/codesensedev/index.json" \
            --api-key ${{ secrets.GITHUB_TOKEN }}

  publish-npm:
    name: Publish npm
    runs-on: ubuntu-latest
    permissions:
      packages: write
      contents: read
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          registry-url: 'https://npm.pkg.github.com/'
          scope: '@codesense'

      - name: Install dependencies
        run: npm ci
        working-directory: ui

      - name: Run tests
        run: npm test
        working-directory: ui

      - name: Set version from tag
        run: |
          VERSION="${{ github.ref_name }}"
          VERSION="${VERSION#v}"
          npm version $VERSION --no-git-tag-version
        working-directory: ui

      - name: Build
        run: npm run build
        working-directory: ui

      - name: Publish
        run: |
          VERSION="${{ github.ref_name }}"
          VERSION="${VERSION#v}"
          if [[ "$VERSION" == *-* ]]; then
            DIST_TAG="${VERSION##*-}"
            DIST_TAG="${DIST_TAG%%.*}"
            npm publish --tag "$DIST_TAG"
          else
            npm publish
          fi
        working-directory: ui
        env:
          NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

---

## 4. Versioning

Both packages share the same version, driven by a GitHub Release:

1. Repository → **Releases** → **Draft a new release**
2. Under **Choose a tag**, type the version (e.g. `v1.0.0`) and select **Create new tag**
3. Add release notes and click **Publish release**

The workflow extracts the version from the release tag (stripping the `v` prefix) and stamps both packages before publishing.

For pre-releases use tags like `v1.1.0-beta.1`. The Actions workflow extracts the pre-release identifier (e.g. `beta`) from the version and passes it as the npm dist-tag — so the package publishes under `beta` rather than overwriting `latest`.

---

## 5. Checklist

- [x] Owner set to `codesensedev` / npm scope `@codesense` throughout
- [x] Package metadata added to `Codesense.AuthKit.csproj`
- [x] npm package scoped to `@codesense/auth-kit` with `publishConfig`
- [x] Add `ui/.npmrc` (committed, without token — token via env var)
- [x] Add `dotnet/nuget.config` (committed, source URL and env-var credentials)
- [x] Create `.github/workflows/publish.yml`
- [ ] Verify `GITHUB_TOKEN` permissions in repository Settings → Actions → Workflow permissions (must be **Read and write**)
- [ ] Publish a `v1.0.0` GitHub Release to trigger the first publish
