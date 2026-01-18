#!/usr/bin/env node

/**
 * sparkfx - Postinstall banner
 * Shows a welcome message when the package is installed
 */

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    cyan: '\x1b[36m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    magenta: '\x1b[35m',
    white: '\x1b[37m',
}

const { cyan, green, yellow, magenta, white, bright, dim, reset } = COLORS

const banner = `
${cyan}${bright}
    ███████╗██████╗  █████╗ ██████╗ ██╗  ██╗███████╗██╗  ██╗
    ██╔════╝██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝██╔════╝╚██╗██╔╝
    ███████╗██████╔╝███████║██████╔╝█████╔╝ █████╗   ╚███╔╝ 
    ╚════██║██╔═══╝ ██╔══██║██╔══██╗██╔═██╗ ██╔══╝   ██╔██╗ 
    ███████║██║     ██║  ██║██║  ██║██║  ██╗██║     ██╔╝ ██╗
    ╚══════╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝
${reset}
${green}${bright}  ⚡ Premium micro-interactions for modern web apps${reset}
${dim}  ─────────────────────────────────────────────────${reset}

${white}  ${bright}✓${reset} 32+ Premium Effects${dim} (bounce, glow, confetti...)${reset}
${white}  ${bright}✓${reset} Zero Dependencies${dim} (pure TypeScript)${reset}
${white}  ${bright}✓${reset} Framework Agnostic${dim} (React, Vue, Svelte, vanilla)${reset}
${white}  ${bright}✓${reset} Fully Typed${dim} (complete IntelliSense)${reset}
${white}  ${bright}✓${reset} Accessible${dim} (respects reduced-motion)${reset}

${yellow}  Quick Start:${reset}
${dim}  import { spark } from 'sparkfx'
  const fx = spark.bounce()${reset}

${magenta}  Docs:${reset} ${cyan}https://sparkfx.dev${reset}
${magenta}  NPM:${reset}  ${cyan}https://npmjs.com/package/sparkfx${reset}

${dim}  Made with ❤️ by Lynch${reset}
`

console.log(banner)
