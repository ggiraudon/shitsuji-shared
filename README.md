# @shitsuji/shared

The contract between [Shitsuji](https://github.com/ggiraudon/shitsuji)'s core and its clients: the HTTP
API's request and response shapes, the live events sent over the WebSocket, and the zod schemas core
validates requests with.

It is used as a **git submodule**, not a published package:

| Repo                 | Path                                                             |
| -------------------- | ---------------------------------------------------------------- |
| `shitsuji` (core)    | `packages/shared`, a pnpm workspace package that core depends on |
| `shitsuji-companion` | planned                                                          |

## Changing the contract

A change here is a change to the API. Make it in this repo first, then update the submodule pointer in
each repo that uses it **in the same pull request as the code that needs it**, so both sides always
build against the same version.

Inside a core checkout (`packages/shared`):

```sh
cd packages/shared
git checkout master && git pull
# edit, then:
pnpm check
git commit -am "..." && git push
cd ../..
git add packages/shared   # records the new submodule commit in core
```

## Commands

| Command      | What it does                                                   |
| ------------ | -------------------------------------------------------------- |
| `pnpm check` | Type-check, Prettier, tests and build: run before every commit |
| `pnpm build` | Compile to `dist/` with type declarations                      |
| `pnpm test`  | Unit tests (vitest)                                            |
