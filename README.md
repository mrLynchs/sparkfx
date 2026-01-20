<p align="center">
  <img src="https://raw.githubusercontent.com/mrLynchs/sparkfx/main/assets/logo.png" alt="sparkfx logo" width="120" />
</p>

<h1 align="center">✨ sparkfx</h1>

<p align="center">
  <strong>45+ micro-interactions that make your UI feel alive</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/sparkfx"><img src="https://img.shields.io/npm/v/sparkfx?color=00ffa3&style=flat-square" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/sparkfx"><img src="https://img.shields.io/npm/dm/sparkfx?color=00d4ff&style=flat-square" alt="downloads" /></a>
  <img src="https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square" alt="typescript" />
  <img src="https://img.shields.io/bundlephobia/minzip/sparkfx?style=flat-square&color=a855f7" alt="bundle size" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="license" />
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#effects">Effects</a> •
  <a href="#integrations">Integrations</a>
</p>

---

## Installation

```bash
npm install sparkfx
```

## Features

| | |
|---|---|
| 🎯 **45+ Effects** | Motion, scroll, visual, text animations |
| 🌊 **Motion** | parallax, float, flip3d, swing, orbit |
| 📜 **Scroll** | reveal, counter with IntersectionObserver |
| 🎨 **Visual** | aurora, matrix, rainbow, hologram, neon |
| ⚡ **API** | combine, sequence, stagger |
| 🎭 **Presets** | gaming, minimal, playful, corporate |
| ♿ **A11y** | prefers-reduced-motion support |
| 📦 **Frameworks** | React, Vue, Svelte, Next.js |

## Quick Start

```js
import { spark } from 'sparkfx'

// Apply single effect
element.classList.add(spark.bounce().className)

// Combine multiple effects
import { combine } from 'sparkfx'
const fx = combine([spark.glow(), spark.bounce()])
```

## Effects

### Basic
```js
spark.bounce()  spark.pulse()  spark.lift()
spark.scale()   spark.shake()  spark.fade()
spark.slide()   spark.rotate()
```

### Motion (v1.2.0) 🆕
```js
spark.parallax({ depth: 0.5, trigger: 'scroll' })
spark.float({ distance: 10, rotate: true })
spark.flip3d({ direction: 'horizontal' })
spark.swing({ angle: 15, damping: true })
spark.orbit({ radius: 50, tilt: true })
```

### Scroll (v1.2.0) 🆕
```js
spark.reveal({ animation: 'fade-up', threshold: 0.2 })
spark.counter({ from: 0, to: 1000, duration: 2000 })
```

### Visual
```js
spark.aurora({ colors: ['#00ffa3', '#00d4ff'] })
spark.matrix({ color: '#00ff00', speed: 5 })
spark.rainbow({ type: 'text' })
spark.neon()  spark.glass()  spark.glitch()
```

### Celebration
```js
spark.confetti()  spark.sparkle()
spark.firework()  spark.celebrate()
```

### Text
```js
spark.typewriter({ speed: 50 })
spark.scramble()  spark.wave()
spark.highlight()
```

## API Utilities

```js
import { combine, sequence, stagger } from 'sparkfx'

// Combine effects
combine([spark.glow(), spark.bounce()])

// Sequence animations
sequence(element, [
  { effect: spark.fade(), delay: 0 },
  { effect: spark.bounce(), delay: 200 }
])

// Stagger elements
stagger('.cards', spark.reveal(), { delay: 100 })
```

## Integrations

| Framework | Import |
|-----------|--------|
| Tailwind CSS | `sparkfx/tailwind` |
| Shadcn/ui | `sparkfx/shadcn` |
| Headless UI | `sparkfx/headless` |
| React | `sparkfx/react` |
| Vue | `sparkfx/vue` |
| Svelte | `sparkfx/svelte` |
| Next.js | `sparkfx/next` |

### Tailwind Plugin
```js
// tailwind.config.js
plugins: [require('sparkfx/tailwind')]
```
```html
<button class="spark-bounce hover:spark-glow">Click</button>
```

## Configuration

```js
import { config } from 'sparkfx'

config({
  defaultDuration: 400,
  theme: 'dark',
  gpuAcceleration: true,
  respectMotionPreference: true
})
```

## Presets

```js
import { presets } from 'sparkfx'

presets.gaming.classes   // 'spark-neon spark-glitch spark-glow'
presets.minimal.classes  // 'spark-lift spark-fade spark-scale'
presets.playful.classes  // 'spark-bounce spark-jelly spark-elastic'
```

---

<p align="center">MIT © <a href="https://github.com/mrLynchs">mrLynchs</a></p>
