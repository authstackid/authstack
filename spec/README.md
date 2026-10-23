# The AuthStack spec

OpenAPI specification for the AuthStack endpoint contract — the integration boundary between [`authstack-ui`](https://github.com/authstackid/authstack-ui) and any backend implementation.

Any backend that satisfies this contract is fully compatible with `authstack-ui`.

## Usage

Use `openapi.yaml` as your build target. Your implementation is compatible with `authstack-ui` when it satisfies this contract.

The spec is published to npm as `@authstackid/authstack-spec`:

```sh
npm install --save-dev @authstackid/authstack-spec
```

## Route prefix

The route prefix is configurable per app — set it to whatever fits your API structure (e.g. `/authstack`). The spec uses `/{prefix}` as a placeholder.

## License

[MIT](LICENSE). The rest of this repo is under the [AuthStack License](../LICENSE).
