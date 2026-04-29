import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = dirname(fileURLToPath(import.meta.url))
const projectRoot = join(rootDir, '..')
const sourcePath = join(projectRoot, 'src/design-system/tokens/tokens.json')
const outputPath = join(projectRoot, 'src/design-system/styles/_tokens.generated.scss')

const source = JSON.parse(await readFile(sourcePath, 'utf8'))

function flatten(prefix, value, lines) {
  if (value === null || value === undefined) {
    return
  }

  if (typeof value !== 'object' || Array.isArray(value)) {
    lines.push(`$${prefix}: ${value};`)
    return
  }

  for (const [key, child] of Object.entries(value)) {
    flatten(`${prefix}-${key}`, child, lines)
  }
}

function toScssMap(object) {
  const entries = Object.entries(object).map(([key, value]) => `${key}: ${value}`)
  return `(${entries.join(', ')})`
}

function emitTypographyTokens(typography, lines) {
  const prefixMap = {
    fontFamilies: 'font-family',
    fontSizes: 'font-size',
    fontWeights: 'font-weight',
    lineHeights: 'line-height',
  }

  for (const [group, values] of Object.entries(typography)) {
    const prefix = prefixMap[group] ?? group

    for (const [tokenName, tokenValue] of Object.entries(values)) {
      lines.push(`$${prefix}-${tokenName}: ${tokenValue};`)
    }
  }
}

function emitSimpleTokenGroup(groupName, values, lines) {
  for (const [tokenName, tokenValue] of Object.entries(values)) {
    lines.push(`$${groupName}-${tokenName}: ${tokenValue};`)
  }
}

const lines = [
  '// This file is generated from src/design-system/tokens/tokens.json.',
  "@use 'sass:map';",
  '',
]

for (const [category, tokens] of Object.entries(source)) {
  if (category === 'colors') {
    for (const [colorName, value] of Object.entries(tokens)) {
      if (colorName === 'semantic') {
        continue
      }

      flatten(`color-${colorName}`, value, lines)
    }

    for (const [themeName, themeTokens] of Object.entries(tokens.semantic)) {
      lines.push(`$theme-${themeName}: ${toScssMap(themeTokens)};`)
    }

    continue
  }

  if (category === 'typography') {
    emitTypographyTokens(tokens, lines)
    continue
  }

  if (category === 'shadows') {
    emitSimpleTokenGroup('shadow', tokens, lines)
    continue
  }

  flatten(category, tokens, lines)
}

lines.push('', '@mixin declare-theme($theme) {')
lines.push('  @each $name, $value in $theme {')
lines.push('    --ds-#{$name}: #{$value};')
lines.push('  }')
lines.push('}')

await writeFile(outputPath, `${lines.join('\n')}\n`)