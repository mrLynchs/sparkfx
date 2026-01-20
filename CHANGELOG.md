# Changelog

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
