/**
 * sparkfx - Premium micro-interactions System
 * Handles dynamic CSS injection for effects
 */

const SPARK_STYLE_ID = 'sparkfx-styles'

let stylesInjected = false
const injectedAnimations = new Set<string>()

/**
 * Base CSS that's always injected
 */
const baseStyles = `
/* @lynch/spark base styles */
.spark-effect {
  transition-property: transform, box-shadow, filter, opacity;
  transition-timing-function: var(--spark-easing, ease-out);
  transition-duration: var(--spark-duration, 300ms);
  will-change: transform;
}

.spark-reduced-motion {
  transition: none !important;
  animation: none !important;
}

/* Ripple container */
.spark-ripple-container {
  position: relative;
  overflow: hidden;
}

.spark-ripple {
  position: absolute;
  border-radius: 50%;
  transform: scale(0);
  animation: spark-ripple-animation 0.6s linear;
  pointer-events: none;
}

@keyframes spark-ripple-animation {
  to {
    transform: scale(4);
    opacity: 0;
  }
}

/* Confetti */
.spark-confetti-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}

.spark-confetti-particle {
  position: absolute;
  width: 10px;
  height: 10px;
  animation: spark-confetti-fall var(--spark-duration, 3s) ease-out forwards;
}

@keyframes spark-confetti-fall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

/* Shimmer */
.spark-shimmer {
  position: relative;
  overflow: hidden;
}

.spark-shimmer::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  animation: spark-shimmer-move var(--spark-duration, 1.5s) infinite;
}

@keyframes spark-shimmer-move {
  to {
    left: 100%;
  }
}

/* Glitch */
.spark-glitch {
  position: relative;
}

.spark-glitch::before,
.spark-glitch::after {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
}

.spark-glitch:hover::before,
.spark-glitch:hover::after {
  opacity: 0.8;
}

.spark-glitch:hover::before {
  color: var(--spark-glitch-color1, #ff0000);
  animation: spark-glitch-1 0.3s infinite;
}

.spark-glitch:hover::after {
  color: var(--spark-glitch-color2, #00ffff);
  animation: spark-glitch-2 0.3s infinite;
}

@keyframes spark-glitch-1 {
  0%, 100% { clip-path: inset(0 0 90% 0); transform: translateX(-2px); }
  25% { clip-path: inset(10% 0 60% 0); transform: translateX(2px); }
  50% { clip-path: inset(40% 0 30% 0); transform: translateX(-2px); }
  75% { clip-path: inset(70% 0 10% 0); transform: translateX(2px); }
}

@keyframes spark-glitch-2 {
  0%, 100% { clip-path: inset(80% 0 0 0); transform: translateX(2px); }
  25% { clip-path: inset(50% 0 20% 0); transform: translateX(-2px); }
  50% { clip-path: inset(20% 0 50% 0); transform: translateX(2px); }
  75% { clip-path: inset(0 0 70% 0); transform: translateX(-2px); }
}

/* Neon glow */
.spark-neon {
  text-shadow:
    0 0 5px var(--spark-neon-color, #fff),
    0 0 10px var(--spark-neon-color, #fff),
    0 0 20px var(--spark-neon-color, #fff),
    0 0 40px var(--spark-neon-color, #0ff),
    0 0 80px var(--spark-neon-color, #0ff);
}

/* Hologram */
.spark-hologram {
  background: linear-gradient(
    45deg,
    rgba(255, 0, 128, 0.3),
    rgba(0, 255, 255, 0.3),
    rgba(255, 255, 0, 0.3)
  );
  background-size: 400% 400%;
  animation: spark-hologram-shift 3s ease infinite;
  -webkit-background-clip: text;
  background-clip: text;
}

@keyframes spark-hologram-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Glass */
.spark-glass {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Typewriter cursor */
.spark-typewriter-cursor {
  animation: spark-cursor-blink 0.7s infinite;
}

@keyframes spark-cursor-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
`

/**
 * Inject base styles into the document
 */
export function injectBaseStyles(): void {
    if (typeof document === 'undefined' || stylesInjected) return

    const style = document.createElement('style')
    style.id = SPARK_STYLE_ID
    style.textContent = baseStyles
    document.head.appendChild(style)
    stylesInjected = true
}

/**
 * Inject a custom animation keyframes
 */
export function injectAnimation(name: string, keyframes: string): void {
    if (typeof document === 'undefined') return
    if (injectedAnimations.has(name)) return

    injectBaseStyles()

    const styleEl = document.getElementById(SPARK_STYLE_ID)
    if (styleEl) {
        styleEl.textContent += `\n@keyframes ${name} { ${keyframes} }`
        injectedAnimations.add(name)
    }
}

/**
 * Generate CSS custom properties for an element
 */
export function generateCSSVars(options: {
    duration?: number
    easing?: string
    intensity?: number
}): Record<string, string> {
    const vars: Record<string, string> = {}

    if (options.duration !== undefined) {
        vars['--spark-duration'] = `${options.duration}ms`
    }
    if (options.easing !== undefined) {
        vars['--spark-easing'] = getEasingValue(options.easing)
    }
    if (options.intensity !== undefined) {
        vars['--spark-intensity'] = String(options.intensity)
    }

    return vars
}

/**
 * Convert easing name to CSS value
 */
export function getEasingValue(easing: string): string {
    const easings: Record<string, string> = {
        linear: 'linear',
        ease: 'ease',
        'ease-in': 'ease-in',
        'ease-out': 'ease-out',
        'ease-in-out': 'ease-in-out',
        spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        elastic: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)',
    }
    return easings[easing] ?? easing
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
