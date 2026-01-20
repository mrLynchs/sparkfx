/**
 * sparkfx - Premium micro-interactions
 * Core engine that powers all effects
 */

import type { SparkBaseOptions, SparkResult } from './types'
import {
    injectBaseStyles as _injectBaseStyles,
    generateCSSVars as _generateCSSVars,
    prefersReducedMotion as _prefersReducedMotion,
} from './styles'

// Re-export for effects
export const injectBaseStyles = _injectBaseStyles
export const generateCSSVars = _generateCSSVars
export const prefersReducedMotion = _prefersReducedMotion

/** Default options */
const defaults: Required<SparkBaseOptions> = {
    duration: 300,
    intensity: 1,
    trigger: 'hover',
    easing: 'ease-out',
    delay: 0,
    reduceMotion: true,
}

/**
 * Merge user options with defaults
 */
export function mergeOptions<T extends SparkBaseOptions>(
    options?: T,
    effectDefaults?: Partial<T>
): Required<SparkBaseOptions> & T {
    return { ...defaults, ...effectDefaults, ...options } as Required<SparkBaseOptions> & T
}

/**
 * Check if animations should be disabled
 */
export function shouldAnimate(options: SparkBaseOptions): boolean {
    if (options.reduceMotion !== false && prefersReducedMotion()) {
        return false
    }
    return true
}

/**
 * Create a basic effect result with common properties
 */
export function createEffectResult(
    options: SparkBaseOptions,
    additionalStyles?: Record<string, string | number>,
    additionalClasses?: string[]
): SparkResult {
    injectBaseStyles()

    const cssVars = generateCSSVars({
        duration: options.duration,
        easing: options.easing,
        intensity: options.intensity,
    })

    const classes = ['sparkfx-effect']
    if (!shouldAnimate(options)) {
        classes.push('sparkfx-reduced-motion')
    }
    if (additionalClasses) {
        classes.push(...additionalClasses)
    }

    return {
        className: classes.join(' '),
        style: { ...cssVars, ...additionalStyles },
    }
}

/**
 * Create a simple effect result from direct properties
 * Used by new effects that manage their own styles
 */
export function createSimpleEffectResult(props: Partial<SparkResult> & { className: string }): SparkResult {
    injectBaseStyles()
    return {
        className: props.className || '',
        style: props.style,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onMouseMove: props.onMouseMove,
        onClick: props.onClick,
        onFocus: props.onFocus,
        onBlur: props.onBlur,
        destroy: props.destroy,
        cleanup: props.cleanup,
    }
}

/**
 * Apply transform with intensity
 */
export function applyIntensity(value: number, intensity: number): number {
    return value * intensity
}

/**
 * Generate a unique ID for elements
 */
let idCounter = 0
export function generateId(): string {
    return `sparkfx-${++idCounter}-${Date.now()}`
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max)
}

/**
 * Validate and sanitize a color input
 * Prevents XSS through color injection
 */
export function sanitizeColor(color: string | undefined, fallback: string = '#ffffff'): string {
    if (!color || typeof color !== 'string') return fallback

    // Remove any non-color characters (XSS prevention)
    const cleaned = color.replace(/[^a-zA-Z0-9#(),.\s%]/g, '')

    // Validate hex color
    if (/^#[0-9A-Fa-f]{3,8}$/.test(cleaned)) return cleaned

    // Validate rgb/rgba
    if (/^rgba?\([^)]+\)$/.test(cleaned)) return cleaned

    // Validate named colors (common ones)
    const namedColors = ['red', 'blue', 'green', 'yellow', 'white', 'black', 'orange', 'purple', 'pink', 'cyan', 'magenta', 'currentColor', 'transparent']
    if (namedColors.includes(cleaned.toLowerCase())) return cleaned

    return fallback
}

/**
 * Validate numeric input with bounds
 */
export function validateNumber(value: number | undefined, min: number, max: number, fallback: number): number {
    if (value === undefined || typeof value !== 'number' || isNaN(value)) return fallback
    return clamp(value, min, max)
}

/**
 * Validate duration (prevent extremely long or negative durations)
 */
export function validateDuration(duration: number | undefined): number {
    return validateNumber(duration, 0, 30000, 300) // Max 30 seconds
}

/**
 * Validate intensity (prevent extreme values)
 */
export function validateIntensity(intensity: number | undefined): number {
    return validateNumber(intensity, 0.1, 5, 1)
}

/**
 * Safe element query - prevents errors on SSR
 */
export function safeQuerySelector(selector: string): Element | null {
    if (typeof document === 'undefined') return null
    try {
        return document.querySelector(selector)
    } catch {
        return null
    }
}

/**
 * Check if running in browser environment
 */
export function isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined'
}

/**
 * Linear interpolation
 */
export function lerp(start: number, end: number, t: number): number {
    return start + (end - start) * t
}

/**
 * Map a value from one range to another
 */
export function mapRange(
    value: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
): number {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}

/**
 * Get element's center position
 */
export function getElementCenter(element: HTMLElement): { x: number; y: number } {
    const rect = element.getBoundingClientRect()
    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
    }
}

/**
 * Get mouse position relative to element center
 */
export function getRelativeMousePosition(
    event: MouseEvent,
    element: HTMLElement
): { x: number; y: number; percentX: number; percentY: number } {
    const rect = element.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const percentX = (x / rect.width - 0.5) * 2 // -1 to 1
    const percentY = (y / rect.height - 0.5) * 2 // -1 to 1

    return { x, y, percentX, percentY }
}

/**
 * Create event handlers for trigger-based effects
 */
export function createTriggerHandlers(
    trigger: SparkBaseOptions['trigger'],
    onActivate: () => void,
    onDeactivate: () => void
): Pick<SparkResult, 'onMouseEnter' | 'onMouseLeave' | 'onClick' | 'onFocus' | 'onBlur'> {
    switch (trigger) {
        case 'hover':
            return {
                onMouseEnter: onActivate,
                onMouseLeave: onDeactivate,
            }
        case 'click':
            return {
                onClick: onActivate,
            }
        case 'focus':
            return {
                onFocus: onActivate,
                onBlur: onDeactivate,
            }
        default:
            return {}
    }
}

/**
 * Random number in range
 */
export function random(min: number, max: number): number {
    return Math.random() * (max - min) + min
}

/**
 * Random item from array
 */
export function randomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)] as T
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => void>(
    fn: T,
    delay: number
): T {
    let timeoutId: any
    return ((...args: any[]) => {
        clearTimeout(timeoutId)
        timeoutId = setTimeout(() => fn(...args), delay)
    }) as any
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => void>(
    fn: T,
    limit: number
): T {
    let inThrottle = false
    return ((...args: any[]) => {
        if (!inThrottle) {
            fn(...args)
            inThrottle = true
            setTimeout(() => (inThrottle = false), limit)
        }
    }) as any
}
