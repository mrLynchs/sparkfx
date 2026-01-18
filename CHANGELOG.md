# Changelog

All notable changes to this project will be documented in this file.

## [1.1.3] - 2026-01-18

### Fixed
- README documentation improvements
- Removed unnecessary emoji formatting
- Cleaner project structure

### Security
- Added `sanitizeColor()` function to prevent XSS through color injection
- Added `validateNumber()`, `validateDuration()`, `validateIntensity()` for input bounds checking
- Added `safeQuerySelector()` for SSR-safe DOM queries
- Added `isBrowser()` helper for environment detection
- Applied sanitization to `glow` effect

### Changed
- Updated .gitignore for GitHub deployment
- Website comments section removed from announcements page

---
https://github.com/mrLynchs/sparkfx.git
## [1.1.2] - 2026-01-18

### Added
- Professional sparkfx logo (SVG + PNG)
- Complete website redesign with modern design system
- Modular i18n structure (separate files per language)
- Multi-language effect descriptions (EN, TR, FR, DE)

### Changed
- globals.css rewritten with design tokens
- Terminal postinstall banner
- README updated for GitHub profile

### Security
- API rate limiting (30 requests/minute)
- Input sanitization for XSS protection

---

## [1.1.1] - 2026-01-17

### Added
- 10 professional effects rewritten: sparkle, firework, hologram, elastic, jelly, typewriter, wave, blur, gradient, highlight

### Fixed
- TypeScript export errors
- Gradient effect style return type

---

## [1.0.0] - 2026-01-17

### Added
- Initial release of sparkfx
- 32 premium micro-interaction effects
- Framework adapters for React, Vue, Svelte, and Next.js
- Full TypeScript support
- Zero dependencies
- Accessibility support with prefers-reduced-motion
- Tree-shakeable exports

### Effects
- **Basic**: bounce, pulse, lift, scale, shake, fade, slide, rotate
- **Premium**: glow, ripple, magnetic, tilt, elastic, jelly, rubber, morph
- **Visual**: glitch, blur, neon, glass, shimmer, gradient, spotlight, hologram
- **Celebration**: confetti, sparkle, firework, celebrate
- **Text**: typewriter, scramble, wave, highlight
