import { readdirSync } from 'node:fs'
import ts from 'typescript'
import { describe, expect, it } from 'vitest'

// Vercel type-checks the functions in api/ with the root tsconfig.json, which has no
// compilerOptions: no strict mode. Code there must also compile without strictNullChecks,
// otherwise the build log reports errors that `tsc -b` (strict) does not show.
describe('api/ functions', () => {
  it('type-check with the non-strict defaults Vercel uses', () => {
    const files = readdirSync(`${process.cwd()}/api`)
      .filter((name) => name.endsWith('.ts'))
      .map((name) => `${process.cwd()}/api/${name}`)
    expect(files.length).toBeGreaterThan(0)
    const program = ts.createProgram(files, {
      noEmit: true,
      skipLibCheck: true,
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      types: ['node'],
    })
    const messages = ts
      .getPreEmitDiagnostics(program)
      .map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
    expect(messages).toEqual([])
  }, 30_000)
})
