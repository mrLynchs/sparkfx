# Changelog

## [1.2.3] - 2026-01-21

### Fixed
- Homepage URL updated to https://sparkfx.vercel.app

---

## [1.2.2] - 2026-01-21

### Added
- Official documentation website: https://sparkfx.vercel.app

### Removed
- Devtools Panel (will return in future version with improvements)

---

## [1.2.1] - 2026-01-21 ⚡ INNOVATION UPDATE

### Added - Event Bus (Animation Communication)

New pub/sub system for communication between animations:

```typescript
import { eventBus, when } from 'sparkfx'

// Listen to animation events
eventBus.on('animation:start', ({ element, effect }) => {
  console.log(`${effect} started on`, element)
})

// Chain animations across elements
when('#modal', 'complete').trigger('#overlay', 'fadeOut')
when('.card', 'start').trigger('.sibling', 'dim')
```

**Event Types:**
- `animation:start` / `animation:complete`
- `animation:pause` / `animation:resume`
- `animation:progress` / `animation:cancel`
- `custom:*` for user-defined events

### Added - Testing Kit (Jest/Vitest Utilities)

First animation library with built-in testing support:

```typescript
import { createTestContext, sparkMatchers } from 'sparkfx/testing'

expect.extend(sparkMatchers)

describe('animations', () => {
  const ctx = createTestContext()
  afterEach(() => ctx.reset())

  test('fadeIn completes in 300ms', () => {
    const anim = ctx.track(spark.fadeIn(element))
    
    ctx.advanceTime(150)
    expect(anim).toHaveProgress(0.5)
    
    ctx.advanceTime(150)
    expect(anim).toBeComplete()
  })
})
```

**Features:**
- Time mocking with `mockTime`
- Custom Jest/Vitest matchers
- Animation state inspection
- Event history recording

### Added - Devtools Panel (Browser Debugging)

Floating debug panel for real-time animation inspection:

```typescript
import { devtools } from 'sparkfx'

devtools.enable()  // or press Ctrl+Shift+S
devtools.pause()   // Pause all animations
devtools.slowMo(0.5)  // Half speed
devtools.exportLog()  // Export debug log
```

**Panel Features:**
- Live FPS counter
- Active animation list with progress
- Pause/Resume/Slow-Mo controls
- Performance warnings
- Draggable panel
- Export animation log as JSON
- URL param: `?sparkfx-debug`

### Changed

- Updated `postinstall` banner with gradient colors
- Enhanced TypeScript types with strict mode
- Modern coding patterns (private class fields, WeakMap)
- Improved error handling with custom error classes

---

## [1.2.0] - 2026-01-21 🚀 MEGA UPDATE

### Added - New Effects (13 new effects)

**Motion Effects** (`parallax`, `float`, `flip3d`, `swing`, `orbit`)
- `parallax` - Scroll/mouse-based depth illusion
- `float` - Gentle floating animation with rotation
- `flip3d` - 3D card flip on hover/click
- `swing` - Pendulum animation with damping
- `orbit` - Elements orbiting in circular/elliptical paths

**Scroll Effects** (`reveal`, `counter`)
- `reveal` - IntersectionObserver-based reveal animations (fade, zoom, slide)
- `counter` - Animated number counting with formatting

**Visual Effects** (`aurora`, `matrix`, `rainbow`)
- `aurora` - Northern lights color wave effect
- `matrix` - Digital rain effect (configurable charset)
- `rainbow` - Animated rainbow gradient cycling

### Added - New Features

**API Utilities**
- `spark.combine()` - Combine multiple effects
- `spark.sequence()` - Chain animations with play/pause/stop
- `spark.stagger()` - Staggered animation timing

**Configuration System**
- `config()` - Global configuration
- `setTheme()` - Dark/light mode
- CSS Variables injection

**Presets**
- 8 preset themes: gaming, minimal, playful, corporate, retro, futuristic, elegant, dark

**Accessibility**
- Full `prefers-reduced-motion` support
- Screen reader announcements
- Focus management utilities

### Changed
- Total effects: 32 → 45+
- Updated TypeScript types
- Improved GPU acceleration
- Better tree-shaking

---

## [1.1.6] - 2026-01-19

### Added
- Tailwind CSS Plugin (`sparkfx/tailwind`)
- Shadcn/ui Components (`sparkfx/shadcn`)
- Headless UI Integration (`sparkfx/headless`)

---

## [1.1.5] - 2026-01-19

### Removed
- Premium/License system - All effects are now free
- Removed `nanoid` and `picocolors` dependencies

---

## [1.0.0] - 2026-01-17

### Added
- Initial release with 32+ effects
- Framework adapters (React, Vue, Svelte, Next.js)
- Full TypeScript support
