/**
 * sparkfx - Premium micro-interactions
 * Core type definitions
 * @version 1.2.0
 */

/** Supported trigger events */
export type SparkTrigger = 'hover' | 'click' | 'focus' | 'appear' | 'always' | 'move' | 'scroll' | 'mouse' | 'auto'

/** Easing functions */
export type SparkEasing =
    | 'linear'
    | 'ease'
    | 'ease-in'
    | 'ease-out'
    | 'ease-in-out'
    | 'spring'
    | 'bounce'
    | 'elastic'
    | string // Custom easing (cubic-bezier, etc.)

/** Direction for directional effects */
export type SparkDirection = 'up' | 'down' | 'left' | 'right'

/** Base options for all effects */
export interface SparkBaseOptions {
    /** Duration in milliseconds (default: 300) */
    duration?: number
    /** Intensity multiplier 0.1-2 (default: 1) */
    intensity?: number
    /** Trigger event (default: 'hover') */
    trigger?: SparkTrigger
    /** Easing function (default: 'ease-out') */
    easing?: SparkEasing
    /** Delay before animation starts in ms (default: 0) */
    delay?: number
    /** Whether to respect prefers-reduced-motion (default: true) */
    reduceMotion?: boolean
}


/** Bounce effect options */
export interface SparkBounceOptions extends SparkBaseOptions {
    /** Number of bounces (default: 1) */
    bounces?: number
    /** Height of bounce in pixels (default: 20) */
    height?: number
}

/** Pulse effect options */
export interface SparkPulseOptions extends SparkBaseOptions {
    /** Number of pulses, -1 for infinite (default: -1) */
    count?: number
    /** Scale amount (default: 1.05) */
    scale?: number
}

/** Lift effect options */
export interface SparkLiftOptions extends SparkBaseOptions {
    /** Lift distance in pixels (default: 8) */
    distance?: number
    /** Whether to add shadow (default: true) */
    shadow?: boolean
}

/** Glow effect options */
export interface SparkGlowOptions extends SparkBaseOptions {
    /** Glow color (default: 'currentColor') */
    color?: string
    /** Glow spread in pixels (default: 20) */
    spread?: number
}

/** Shake effect options */
export interface SparkShakeOptions extends SparkBaseOptions {
    /** Shake intensity in pixels (default: 5) */
    distance?: number
    /** Number of shakes (default: 3) */
    count?: number
}

/** Scale effect options */
export interface SparkScaleOptions extends SparkBaseOptions {
    /** Scale factor (default: 1.1) */
    scale?: number
}

/** Ripple effect options */
export interface SparkRippleOptions extends SparkBaseOptions {
    /** Ripple color (default: 'rgba(255,255,255,0.3)') */
    color?: string
}

/** Magnetic effect options */
export interface SparkMagneticOptions extends SparkBaseOptions {
    /** Maximum pull distance in pixels (default: 20) */
    distance?: number
    /** Magnetic strength 0-1 (default: 0.5) */
    strength?: number
}

/** Tilt effect options */
export interface SparkTiltOptions extends SparkBaseOptions {
    /** Maximum tilt angle in degrees (default: 15) */
    angle?: number
    /** Perspective in pixels (default: 1000) */
    perspective?: number
    /** Glare effect (default: false) */
    glare?: boolean
}

/** Glitch effect options */
export interface SparkGlitchOptions extends SparkBaseOptions {
    /** Glitch intensity (default: 1) */
    intensity?: number
    /** Glitch color 1 (default: '#ff0000') */
    color1?: string
    /** Glitch color 2 (default: '#00ffff') */
    color2?: string
}

/** Confetti effect options */
export interface SparkConfettiOptions extends SparkBaseOptions {
    /** Number of particles (default: 30) */
    count?: number
    /** Particle colors */
    colors?: string[]
    /** Spread angle (default: 60) */
    spread?: number
}

/** Slide effect options */
export interface SparkSlideOptions extends SparkBaseOptions {
    /** Slide direction (default: 'up') */
    direction?: SparkDirection
    /** Slide distance in pixels (default: 20) */
    distance?: number
}

/** Typewriter effect options */
export interface SparkTypewriterOptions extends SparkBaseOptions {
    /** Typing speed in ms per character (default: 50) */
    speed?: number
    /** Cursor character (default: '|') */
    cursor?: string
    /** Whether to loop (default: false) */
    loop?: boolean
}

/** Result of applying a spark effect */
export interface SparkResult {
    /** Class name to apply */
    className: string
    /** Style object for inline styles */
    style?: Record<string, string | number>
    /** Event handlers */
    onMouseEnter?: (e: MouseEvent) => void
    onMouseLeave?: (e: MouseEvent) => void
    onMouseMove?: (e: MouseEvent) => void
    onClick?: (e: MouseEvent) => void
    onFocus?: (e: FocusEvent) => void
    onBlur?: (e: FocusEvent) => void
    /** Cleanup function */
    destroy?: () => void
    cleanup?: (element?: HTMLElement) => void
}

/** Alias for SparkResult */
export type SparkEffectResult = SparkResult

/** Effect function type */
export type SparkEffect<T extends SparkBaseOptions = SparkBaseOptions> = (
    options?: T
) => SparkResult

/** All effect names */
export type SparkEffectName =
    | 'bounce'
    | 'pulse'
    | 'lift'
    | 'glow'
    | 'shake'
    | 'scale'
    | 'fade'
    | 'slide'
    | 'rotate'
    | 'ripple'
    | 'magnetic'
    | 'tilt'
    | 'morph'
    | 'elastic'
    | 'jelly'
    | 'rubber'
    | 'blur'
    | 'glitch'
    | 'neon'
    | 'glass'
    | 'gradient'
    | 'shimmer'
    | 'spotlight'
    | 'hologram'
    | 'confetti'
    | 'sparkle'
    | 'firework'
    | 'celebrate'
    | 'typewriter'
    | 'scramble'
    | 'wave'
    | 'highlight'
