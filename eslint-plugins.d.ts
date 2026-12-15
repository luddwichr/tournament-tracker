// eslint-plugin-no-unsanitized ships no type declarations.
// This covers the one export that eslint.config.ts uses.
declare module 'eslint-plugin-no-unsanitized' {
  import type { ESLint, Linter } from 'eslint'

  const plugin: ESLint.Plugin & { configs: { recommended: Linter.Config } }
  export default plugin
}
