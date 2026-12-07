# bs58 (vendored)

Prebuilt, vendored copy of a bs58-compatible base58 codec so every tooling
script uses one exact build (`dist/bs58.min.cjs`) regardless of what the
root `bs58` dependency resolves to. Kept out of bundling/minification to
avoid drift between the CLI, api-server and dashboard entry points.
