<p align="center">
  <img src="https://hizliresim.com/8scxm3d" alt="sparkfx" width="100" />
</p>

<h1 align="center">sparkfx</h1>

<p align="center">
  <strong>Micro-interactions that make your UI feel alive</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/sparkfx"><img src="https://img.shields.io/npm/v/sparkfx?color=00ffa3&style=flat-square" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/sparkfx"><img src="https://img.shields.io/npm/dm/sparkfx?color=00d4ff&style=flat-square" alt="downloads" /></a>
  <img src="https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square" alt="typescript" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="license" />
</p>

---

```bash
npm install sparkfx
```

## Quick Start

```js
import { spark } from 'sparkfx'

const fx = spark.bounce()
element.classList.add(fx.className)
```

## React

```jsx
import { useRef, useEffect } from 'react'
import { spark } from 'sparkfx'

function Button() {
  const ref = useRef(null)
  
  useEffect(() => {
    const fx = spark.glow({ color: '#00ffa3' })
    ref.current.classList.add(fx.className)
    ref.current.addEventListener('mouseenter', fx.onMouseEnter)
    ref.current.addEventListener('mouseleave', fx.onMouseLeave)
  }, [])
  
  return <button ref={ref}>Hover me</button>
}
```

## All 32+ Effects

**Basic:** bounce, pulse, lift, scale, shake, fade, slide, rotate

**Advanced:** glow, ripple, magnetic, tilt, elastic, jelly, rubber, morph

**Visual:** glitch, blur, neon, glass, shimmer, gradient, spotlight, hologram

**Celebration:** confetti, sparkle, firework, celebrate

**Text:** typewriter, scramble, wave, highlight

## Customization

```js
spark.glow({ color: '#ff0', spread: 30, duration: 500 })
spark.tilt({ angle: 20, glare: true })
spark.confetti({ colors: ['#ff0', '#0ff'], particleCount: 50 })
```

## Frameworks

Works with React, Vue, Svelte, Next.js, or plain JS.

---

MIT · [mrLynchs](https://github.com/mrLynchs)
