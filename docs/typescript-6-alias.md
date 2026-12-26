# TypeScript 6 alias for linting

TypeScript 7 (`tsc`) type-checks the whole project, including the `.vue` files.
TypeScript 6 is still installed, but only because the linters need it.
This file documents why, and when the alias can go.

## The setup

`package.json` allows no comments, hence this file.

- `"@typescript/native": "npm:typescript@7.…"` is the real TypeScript 7.
  It owns the `tsc` binary that `npm run typecheck` runs over all four projects.
- `"@vue/content-mapper"` teaches `tsc` to read `.vue` files.
  It is configured as `contentMappers` in `tsconfig.app.json`, which the vitest and e2e projects extend.
  It looks for TypeScript 7 under the name `@typescript/native`, so that alias must keep its name.
- `tsc` only loads a content mapper when `--runExternalCode` is set, because a mapper is third-party code.
- `"typescript": "npm:@typescript/typescript6@…"` makes the package name `typescript` resolve to Microsoft's TS 6
  compatibility repackage.
  Every tool that does `require("typescript")` gets the TS 6 JS API from it.
  It ships its binary as `tsc6`, so it does not collide with `tsc`.

The content mapper is an alpha.
The npm tag `latest` points to a much older alpha, so always install it by version.

## Why the alias remains

| Tool                    | Problem                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------- |
| `typescript-eslint`     | Its peer range ends below TypeScript 6.1, and its native backend does not support `extraFileExtensions` |
| `eslint-plugin-sonarjs` | It depends on `typescript` with the same upper limit                                                    |

`eslint.config.ts` needs `extraFileExtensions` to lint `.vue` files with type information.
Stable support for TypeScript 7 is tracked in
[typescript-eslint#13457](https://github.com/typescript-eslint/typescript-eslint/issues/13457).

## The editor

`.vscode/settings.json` points VS Code at the TS 6 alias, because the Vue extension needs the TS 6 API.
Don't install the "TypeScript (Native Preview)" extension for this repo.
It takes over as the default TS server.

## When the alias can go

Both tools have to accept TypeScript 7 first.

1. Check that `@vue/content-mapper` finds TypeScript 7 under the name `typescript`.
2. Replace the two aliased devDependencies with a single `"typescript": "7.x"`.
3. Update the editor settings and the `no-unsafe-*` exceptions in `eslint.config.ts`.
4. Delete this file and the places that link to it.
