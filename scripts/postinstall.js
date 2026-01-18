#!/usr/bin/env node

/**
 * sparkfx postinstall - Welcome message
 * Uses native ANSI codes (no dependencies required)
 */

const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
}

const banner = `
${c.cyan}${c.bold}
  ███████╗██████╗  █████╗ ██████╗ ██╗  ██╗███████╗██╗  ██╗
  ██╔════╝██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝██╔════╝╚██╗██╔╝
  ███████╗██████╔╝███████║██████╔╝█████╔╝ █████╗   ╚███╔╝ 
  ╚════██║██╔═══╝ ██╔══██║██╔══██╗██╔═██╗ ██╔══╝   ██╔██╗ 
  ███████║██║     ██║  ██║██║  ██║██║  ██╗██║     ██╔╝ ██╗
  ╚══════╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝
${c.reset}
${c.green}${c.bold}  ⚡ Premium micro-interactions v1.1.5${c.reset}
${c.dim}  ─────────────────────────────────────────────${c.reset}

  ${c.bold}✓${c.reset} 32+ Effects ${c.dim}(bounce, glow, confetti...)${c.reset}
  ${c.bold}✓${c.reset} TypeScript   ${c.dim}(full IntelliSense)${c.reset}
  ${c.bold}✓${c.reset} Any Framework ${c.dim}(React, Vue, Svelte, vanilla)${c.reset}

${c.yellow}  Quick Start:${c.reset}
${c.dim}  import { spark } from 'sparkfx'
  spark.bounce() // Free
  spark.glow()   // Pro${c.reset}

${c.magenta}  Links:${c.reset}
  ${c.cyan}npmjs.com/package/sparkfx${c.reset}
  ${c.cyan}github.com/mrLynchs/sparkfx${c.reset}

${c.dim}  Made with ❤️  by Lynch${c.reset}
`

console.log(banner)
