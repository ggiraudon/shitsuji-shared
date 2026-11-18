# Agent instructions

This repo is Shitsuji's API contract, included as a git submodule in other repos (see README.md).

- Keep it small: types, zod schemas and constants that a server and a client must agree on. No logic,
  no I/O, no dependencies beyond zod.
- Everything exported goes through `src/index.ts`.
- Run `pnpm check` before every commit. Commit small and often.
- A breaking change to a shape must be matched by core (and any client) in the pull request that moves
  their submodule pointer; never leave a consumer pointing at a contract it does not compile against.
- Never push, force-push or rewrite published history unless the owner asks.
- Default branch: `master`.
