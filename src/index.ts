/**
 * SparkFX v1.2.2 - Micro-interactions for modern web applications
 * All effects are free and open source
 * 
 * Features:
 * - 45+ Effects: Motion, scroll, visual, text animations
 * - Event Bus: Animation communication system
 * - Testing Kit: Jest/Vitest animation testing utilities
 * 
 * @version 1.2.2
 * @license MIT
 */

// ============================================================================
// CORE EXPORTS
// ============================================================================
export * from './core/types'
export { injectBaseStyles, prefersReducedMotion } from './core/styles'
export { config, updateConfig, getConfig, setTheme, onThemeChange } from './core/config'
export { presets, getPresetClasses, getPresetNames, type PresetName } from './core/presets'
export * from './core/a11y'

// ============================================================================
// EVENT BUS
// ============================================================================
export {
    eventBus,
    SparkEventBus,
    on,
    once,
    emit,
    when,
    type AnimationEventType,
    type SparkEventType,
    type SparkEventPayload,
    type SparkEventHandler,
    type SubscriptionOptions
} from './core/event-bus'

// ============================================================================
// API EXPORTS
// ============================================================================
export { combine } from './api/combine'
export { sequence, type SequenceStep, type SequenceOptions } from './api/sequence'
export { stagger, type StaggerOptions } from './api/stagger'

// ============================================================================
// BASIC EFFECTS
// ============================================================================
export { bounce } from './effects/basic/bounce'
export { pulse } from './effects/basic/pulse'
export { lift } from './effects/basic/lift'
export { scale } from './effects/basic/scale'
export { shake } from './effects/basic/shake'
export { fade } from './effects/basic/fade'
export { slide } from './effects/basic/slide'
export { rotate } from './effects/basic/rotate'

// ============================================================================
// PREMIUM EFFECTS
// ============================================================================
export { glow } from './effects/premium/glow'
export { ripple } from './effects/premium/ripple'
export { magnetic } from './effects/premium/magnetic'
export { tilt } from './effects/premium/tilt'
export { elastic } from './effects/premium/elastic'
export { jelly } from './effects/premium/jelly'
export { rubber } from './effects/premium/rubber'
export { morph } from './effects/premium/morph'

// ============================================================================
// VISUAL EFFECTS
// ============================================================================
export { glitch } from './effects/visual/glitch'
export { blur } from './effects/visual/blur'
export { neon } from './effects/visual/neon'
export { glass } from './effects/visual/glass'
export { shimmer } from './effects/visual/shimmer'
export { gradient } from './effects/visual/gradient'
export { spotlight } from './effects/visual/spotlight'
export { hologram } from './effects/visual/hologram'
export { aurora } from './effects/visual/aurora'
export { matrix } from './effects/visual/matrix'
export { rainbow } from './effects/visual/rainbow'

// ============================================================================
// MOTION EFFECTS (NEW in v1.2.0)
// ============================================================================
export { parallax } from './effects/motion/parallax'
export { float } from './effects/motion/float'
export { flip3d } from './effects/motion/flip3d'
export { swing } from './effects/motion/swing'
export { orbit } from './effects/motion/orbit'

// ============================================================================
// SCROLL EFFECTS (NEW in v1.2.0)
// ============================================================================
export { reveal } from './effects/scroll/reveal'
export { counter } from './effects/scroll/counter'

// ============================================================================
// CELEBRATION EFFECTS
// ============================================================================
export { confetti } from './effects/celebration/confetti'
export { sparkle } from './effects/celebration/sparkle'
export { firework } from './effects/celebration/firework'
export { celebrate } from './effects/celebration/celebrate'

// ============================================================================
// TEXT EFFECTS
// ============================================================================
export { typewriter } from './effects/text/typewriter'
export { scramble } from './effects/text/scramble'
export { wave } from './effects/text/wave'
export { highlight } from './effects/text/highlight'

// ============================================================================
// IMPORTS FOR SPARK OBJECT
// ============================================================================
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
import { aurora } from './effects/visual/aurora'
import { matrix } from './effects/visual/matrix'
import { rainbow } from './effects/visual/rainbow'
import { parallax } from './effects/motion/parallax'
import { float } from './effects/motion/float'
import { flip3d } from './effects/motion/flip3d'
import { swing } from './effects/motion/swing'
import { orbit } from './effects/motion/orbit'
import { reveal } from './effects/scroll/reveal'
import { counter } from './effects/scroll/counter'
import { confetti } from './effects/celebration/confetti'
import { sparkle } from './effects/celebration/sparkle'
import { firework } from './effects/celebration/firework'
import { celebrate } from './effects/celebration/celebrate'
import { typewriter } from './effects/text/typewriter'
import { scramble } from './effects/text/scramble'
import { wave } from './effects/text/wave'
import { highlight } from './effects/text/highlight'

// ============================================================================
// MAIN SPARK OBJECT
// ============================================================================

/**
 * Main spark object with all effects
 * 
 * @example
 * ```typescript
 * import { spark } from 'sparkfx'
 * 
 * // Single effect
 * element.classList.add(spark.bounce().className)
 * 
 * // Combined effects
 * const fx = spark.combine([spark.glow(), spark.bounce()])
 * element.classList.add(...fx.className.split(' '))
 * ```
 */
export const spark = {
    // Basic Effects
    bounce,
    pulse,
    lift,
    scale,
    shake,
    fade,
    slide,
    rotate,

    // Premium Effects
    glow,
    ripple,
    magnetic,
    tilt,
    elastic,
    jelly,
    rubber,
    morph,

    // Visual Effects
    glitch,
    blur,
    neon,
    glass,
    shimmer,
    gradient,
    spotlight,
    hologram,
    aurora,
    matrix,
    rainbow,

    // Motion Effects (v1.2.0)
    parallax,
    float,
    flip3d,
    swing,
    orbit,

    // Scroll Effects (v1.2.0)
    reveal,
    counter,

    // Celebration Effects
    confetti,
    sparkle,
    firework,
    celebrate,

    // Text Effects
    typewriter,
    scramble,
    wave,
    highlight,
} as const

export default spark
