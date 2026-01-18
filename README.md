<p align="center">
  <img src="https://raw.githubusercontent.com/mrLynchs/sparkfx/main/logo.png" alt="sparkfx" width="120" />
</p>

<h1 align="center">sparkfx</h1>

<p align="center">
  <strong>Micro-interactions for the modern web</strong><br>
  32+ effects · Zero dependencies · Framework agnostic
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/sparkfx">
    <img src="https://img.shields.io/npm/v/sparkfx?color=00ffa3&style=flat-square" alt="npm version" />
  </a>
  <a href="https://www.npmjs.com/package/sparkfx">
    <img src="https://img.shields.io/npm/dm/sparkfx?color=00d4ff&style=flat-square" alt="downloads" />
  </a>
  <img src="https://img.shields.io/badge/dependencies-0-brightgreen?style=flat-square" alt="dependencies" />
</p>

---

## Install

```bash
npm install sparkfx
```

## Quick Start

```js
import { spark } from 'sparkfx'

const fx = spark.bounce()
element.classList.add(fx.className)
```

## React Example

```jsx
import { useRef, useEffect } from 'react'
import { spark } from 'sparkfx'

function Button() {
  const ref = useRef(null)
  
  useEffect(() => {
    const fx = spark.glow({ color: '#00ffa3' })
    ref.current.classList.add(fx.className)
  }, [])
  
  return <button ref={ref}>Hover me</button>
}
```

## Available Effects

| Category | Effects |
|----------|---------|
| Basic | bounce, pulse, lift, scale, shake, fade, slide, rotate |
| Premium | glow, ripple, magnetic, tilt, elastic, jelly, rubber, morph |
| Visual | glitch, blur, neon, glass, shimmer, gradient, spotlight, hologram |
| Celebration | confetti, sparkle, firework, celebrate |
| Text | typewriter, scramble, wave, highlight |

## Customization

Every effect accepts options:

```js
spark.glow({ color: '#00ffa3', spread: 20, duration: 300 })
spark.tilt({ angle: 15, glare: true })
spark.confetti({ colors: ['#ff0', '#0ff'], particleCount: 50 })
```

## Framework Adapters

```js
import { useSpark } from 'sparkfx/react'   // React
import { useSpark } from 'sparkfx/vue'     // Vue
import { useSpark } from 'sparkfx/next'    // Next.js
import { spark } from 'sparkfx/svelte'     // Svelte
```

## Bundle Size

~28kb gzipped (full bundle). Individual effects are 1-2kb each.

---

MIT License · [mrLynchs](https://github.com/mrLynchs)
