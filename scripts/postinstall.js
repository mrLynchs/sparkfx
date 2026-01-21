#!/usr/bin/env node

/**
 * SparkFX v1.2.1 - Premium Micro-Interactions
 * 
 * Beautiful postinstall banner with colors.
 * Uses native ANSI codes (zero dependencies).
 */

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  underline: '\x1b[4m',

  // Foreground colors
  black: '\x1b[30m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',

  // Bright foreground
  brightBlack: '\x1b[90m',
  brightRed: '\x1b[91m',
  brightGreen: '\x1b[92m',
  brightYellow: '\x1b[93m',
  brightBlue: '\x1b[94m',
  brightMagenta: '\x1b[95m',
  brightCyan: '\x1b[96m',
  brightWhite: '\x1b[97m',

  // Background colors
  bgBlack: '\x1b[40m',
  bgRed: '\x1b[41m',
  bgGreen: '\x1b[42m',
  bgYellow: '\x1b[43m',
  bgBlue: '\x1b[44m',
  bgMagenta: '\x1b[45m',
  bgCyan: '\x1b[46m',
  bgWhite: '\x1b[47m',
}

const c = colors

// Check if we should show colors (not in CI, not piped)
const supportsColor = process.stdout.isTTY && !process.env.NO_COLOR

const colorize = (text, ...colorCodes) => {
  if (!supportsColor) return text
  return colorCodes.join('') + text + c.reset
}

// Gradient effect for ASCII art (magenta -> cyan)
const gradientLine = (line, index, total) => {
  if (!supportsColor) return line

  // Alternate between magenta and cyan for gradient effect
  const colors = [c.magenta, c.brightMagenta, c.brightCyan, c.cyan]
  const colorIndex = Math.floor((index / total) * colors.length)
  return (colors[colorIndex] || c.cyan) + line + c.reset
}

// ASCII Art Logo
const logo = [
  '   ███████╗██████╗  █████╗ ██████╗ ██╗  ██╗███████╗██╗  ██╗',
  '   ██╔════╝██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝██╔════╝╚██╗██╔╝',
  '   ███████╗██████╔╝███████║██████╔╝█████╔╝ █████╗   ╚███╔╝ ',
  '   ╚════██║██╔═══╝ ██╔══██║██╔══██╗██╔═██╗ ██╔══╝   ██╔██╗ ',
  '   ███████║██║     ██║  ██║██║  ██║██║  ██╗██║     ██╔╝ ██╗',
  '   ╚══════╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝',
]

// Version badge
const version = '1.2.1'

// Build the banner
const banner = `
${logo.map((line, i) => gradientLine(line, i, logo.length)).join('\n')}

  ${colorize('⚡ Premium Micro-Interactions', c.bold, c.brightWhite)} ${colorize(`v${version}`, c.green, c.bold)}
  ${colorize('─'.repeat(52), c.dim)}

  ${colorize('✨ NEW in v1.2.1:', c.yellow, c.bold)}
  
  ${colorize('•', c.cyan)} ${colorize('Event Bus', c.bold)}      ${colorize('Animation communication system', c.dim)}
  ${colorize('•', c.cyan)} ${colorize('Testing Kit', c.bold)}    ${colorize('Jest/Vitest animation testing', c.dim)}
  ${colorize('•', c.cyan)} ${colorize('Devtools', c.bold)}       ${colorize('Browser debugging panel (Ctrl+Shift+S)', c.dim)}
  ${colorize('•', c.cyan)} ${colorize('45+ Effects', c.bold)}    ${colorize('Motion, scroll, visual, celebration', c.dim)}

  ${colorize('Quick Start:', c.yellow)}
  ${colorize("import { spark, devtools } from 'sparkfx'", c.dim)}
  ${colorize('spark.bounce()', c.brightWhite)}  ${colorize('// Apply effect', c.dim)}
  ${colorize('devtools.enable()', c.brightWhite)}  ${colorize('// Debug panel', c.dim)}

  ${colorize('Links:', c.magenta)}
  ${colorize('📦', c.yellow)} ${colorize('npmjs.com/package/sparkfx', c.cyan, c.underline)}
  ${colorize('⭐', c.yellow)} ${colorize('github.com/mrLynchs/sparkfx', c.cyan, c.underline)}
  ${colorize('Discord', c.yellow)} ${colorize('https://discord.gg/C7Txfpcxjz', c.cyan, c.underline)}

  ${colorize('─'.repeat(52), c.dim)}
  ${colorize('Made with', c.dim)} ${colorize('❤️', c.red)} ${colorize('by', c.dim)} ${colorize('Lynch', c.bold, c.brightWhite)}
`

// Print the banner
console.log(banner)
