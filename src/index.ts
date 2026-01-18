/**
 * sparkfx - Micro-interactions for modern web applications
 * All effects are free and open source
 */

// Core exports
export * from './core/types'
export { injectBaseStyles, prefersReducedMotion } from './core/styles'

// Basic effects
export { bounce } from './effects/basic/bounce'
export { pulse } from './effects/basic/pulse'
export { lift } from './effects/basic/lift'
export { scale } from './effects/basic/scale'
export { shake } from './effects/basic/shake'
export { fade } from './effects/basic/fade'
export { slide } from './effects/basic/slide'
export { rotate } from './effects/basic/rotate'

// Premium effects
export { glow } from './effects/premium/glow'
export { ripple } from './effects/premium/ripple'
export { magnetic } from './effects/premium/magnetic'
export { tilt } from './effects/premium/tilt'
export { elastic } from './effects/premium/elastic'
export { jelly } from './effects/premium/jelly'
export { rubber } from './effects/premium/rubber'
export { morph } from './effects/premium/morph'

// Visual effects
export { glitch } from './effects/visual/glitch'
export { blur } from './effects/visual/blur'
export { neon } from './effects/visual/neon'
export { glass } from './effects/visual/glass'
export { shimmer } from './effects/visual/shimmer'
export { gradient } from './effects/visual/gradient'
export { spotlight } from './effects/visual/spotlight'
export { hologram } from './effects/visual/hologram'

// Celebration effects
export { confetti } from './effects/celebration/confetti'
export { sparkle } from './effects/celebration/sparkle'
export { firework } from './effects/celebration/firework'
export { celebrate } from './effects/celebration/celebrate'

// Text effects
export { typewriter } from './effects/text/typewriter'
export { scramble } from './effects/text/scramble'
export { wave } from './effects/text/wave'
export { highlight } from './effects/text/highlight'

// Convenience object with all effects
import { bounce } from './effects/basic/bounce'
import { pulse } from './effects/basic/pulse'
import { lift } from './effects/basic/lift'
import { scale } from './effects/basic/scale'
import { shake } from './effects/basic/shake'
import { fade } from './effects/basic/fade'
import { slide } from './effects/basic/slide'
import { rotate } from './effects/basic/rotate'
import { glow } from './effects/premium/glow'
import { ripple } from './effects/premium/ripple'
import { magnetic } from './effects/premium/magnetic'
import { tilt } from './effects/premium/tilt'
import { elastic } from './effects/premium/elastic'
import { jelly } from './effects/premium/jelly'
import { rubber } from './effects/premium/rubber'
import { morph } from './effects/premium/morph'
import { glitch } from './effects/visual/glitch'
import { blur } from './effects/visual/blur'
import { neon } from './effects/visual/neon'
import { glass } from './effects/visual/glass'
import { shimmer } from './effects/visual/shimmer'
import { gradient } from './effects/visual/gradient'
import { spotlight } from './effects/visual/spotlight'
import { hologram } from './effects/visual/hologram'
import { confetti } from './effects/celebration/confetti'
import { sparkle } from './effects/celebration/sparkle'
import { firework } from './effects/celebration/firework'
import { celebrate } from './effects/celebration/celebrate'
import { typewriter } from './effects/text/typewriter'
import { scramble } from './effects/text/scramble'
import { wave } from './effects/text/wave'
import { highlight } from './effects/text/highlight'

/**
 * Main spark object with all effects
 * @example
 * import { spark } from 'sparkfx'
 * <button {...spark.bounce()}>Click me</button>
 */
export const spark = {
    // Basic
    bounce,
    pulse,
    lift,
    scale,
    shake,
    fade,
    slide,
    rotate,
    // Premium
    glow,
    ripple,
    magnetic,
    tilt,
    elastic,
    jelly,
    rubber,
    morph,
    // Visual
    glitch,
    blur,
    neon,
    glass,
    shimmer,
    gradient,
    spotlight,
    hologram,
    // Celebration
    confetti,
    sparkle,
    firework,
    celebrate,
    // Text
    typewriter,
    scramble,
    wave,
    highlight,
} as const

export default spark
