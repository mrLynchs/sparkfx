/**
 * sparkfx Utility Functions
 * Helper functions for effects, animations, and DOM operations
 * 
 * @module core/utils
 * @version 1.2.0
 */

import { configManager } from './config'

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface AnimationOptions {
    duration?: number
    easing?: string
    delay?: number
    fill?: FillMode
}

export interface Point {
    x: number
    y: number
}

export interface Rect {
    top: number
    left: number
    width: number
    height: number
}

// ============================================================================
// DOM UTILITIES
// ============================================================================

/**
 * Check if code is running in browser environment
 */
export function isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof document !== 'undefined'
}

/**
 * Safely query DOM element
 */
export function safeQuerySelector<T extends Element = Element>(
    selector: string,
    parent: ParentNode = document
): T | null {
    if (!isBrowser()) return null
    try {
        return parent.querySelector<T>(selector)
    } catch {
        return null
    }
}

/**
 * Safely query all DOM elements
 */
export function safeQuerySelectorAll<T extends Element = Element>(
    selector: string,
    parent: ParentNode = document
): T[] {
    if (!isBrowser()) return []
    try {
        return Array.from(parent.querySelectorAll<T>(selector))
    } catch {
        return []
    }
}

/**
 * Get element's bounding rect with scroll offset
 */
export function getElementRect(element: Element): Rect {
    const rect = element.getBoundingClientRect()
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    return {
        top: rect.top + scrollTop,
        left: rect.left + scrollLeft,
        width: rect.width,
        height: rect.height,
    }
}

/**
 * Get element center point
 */
export function getElementCenter(element: Element): Point {
    const rect = element.getBoundingClientRect()
    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
    }
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element: Element, threshold = 0): boolean {
    if (!isBrowser()) return false

    const rect = element.getBoundingClientRect()
    const windowHeight = window.innerHeight || document.documentElement.clientHeight
    const windowWidth = window.innerWidth || document.documentElement.clientWidth

    const vertInView = (rect.top <= windowHeight * (1 - threshold)) &&
        ((rect.top + rect.height) >= windowHeight * threshold)
    const horInView = (rect.left <= windowWidth * (1 - threshold)) &&
        ((rect.left + rect.width) >= windowWidth * threshold)

    return vertInView && horInView
}

// ============================================================================
// ANIMATION UTILITIES
// ============================================================================

/**
 * Generate unique animation ID
 */
let animationCounter = 0
export function generateAnimationId(prefix = 'spark'): string {
    return `${prefix}-${Date.now().toString(36)}-${(animationCounter++).toString(36)}`
}

/**
 * Create CSS keyframes and inject into document
 */
export function injectKeyframes(name: string, keyframes: string): void {
    if (!isBrowser()) return

    const styleId = `spark-keyframes-${name}`
    if (document.getElementById(styleId)) return

    const style = document.createElement('style')
    style.id = styleId
    style.textContent = `@keyframes ${name} { ${keyframes} }`
    document.head.appendChild(style)
}

/**
 * Remove injected keyframes
 */
export function removeKeyframes(name: string): void {
    if (!isBrowser()) return

    const style = document.getElementById(`spark-keyframes-${name}`)
    if (style) {
        style.remove()
    }
}

/**
 * Apply GPU-accelerated transform
 */
export function applyTransform(
    element: HTMLElement,
    transform: string,
    options: AnimationOptions = {}
): void {
    const config = configManager.get()
    const duration = options.duration ?? config.defaultDuration
    const easing = options.easing ?? config.defaultEasing

    if (config.gpuAcceleration) {
        element.style.willChange = 'transform'
    }

    element.style.transition = `transform ${duration}ms ${easing}`
    element.style.transform = transform
}

/**
 * Reset transform
 */
export function resetTransform(element: HTMLElement): void {
    element.style.transform = ''
    element.style.willChange = ''
    element.style.transition = ''
}

/**
 * Request animation frame with fallback
 */
export const raf = isBrowser()
    ? window.requestAnimationFrame.bind(window)
    : (callback: FrameRequestCallback) => setTimeout(callback, 16)

/**
 * Cancel animation frame with fallback
 */
export const cancelRaf = isBrowser()
    ? window.cancelAnimationFrame.bind(window)
    : (id: number) => clearTimeout(id)

// ============================================================================
// MATH UTILITIES
// ============================================================================

/**
 * Clamp number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max)
}

/**
 * Linear interpolation
 */
export function lerp(start: number, end: number, factor: number): number {
    return start + (end - start) * factor
}

/**
 * Map value from one range to another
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
 * Calculate distance between two points
 */
export function distance(p1: Point, p2: Point): number {
    const dx = p2.x - p1.x
    const dy = p2.y - p1.y
    return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Calculate angle between two points (in radians)
 */
export function angle(p1: Point, p2: Point): number {
    return Math.atan2(p2.y - p1.y, p2.x - p1.x)
}

/**
 * Convert degrees to radians
 */
export function degToRad(degrees: number): number {
    return degrees * (Math.PI / 180)
}

/**
 * Convert radians to degrees
 */
export function radToDeg(radians: number): number {
    return radians * (180 / Math.PI)
}

/**
 * Generate random number between min and max
 */
export function random(min: number, max: number): number {
    return Math.random() * (max - min) + min
}

/**
 * Generate random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
    return Math.floor(random(min, max + 1))
}

// ============================================================================
// COLOR UTILITIES
// ============================================================================

/**
 * Parse color string to RGB values
 */
export function parseColor(color: string): { r: number; g: number; b: number } | null {
    if (!isBrowser()) return null

    // Use canvas to parse color
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
    const data = ctx.getImageData(0, 0, 1, 1).data

    return { r: data[0], g: data[1], b: data[2] }
}

/**
 * Convert RGB to hex
 */
export function rgbToHex(r: number, g: number, b: number): string {
    const toHex = (n: number) => {
        const hex = clamp(Math.round(n), 0, 255).toString(16)
        return hex.length === 1 ? '0' + hex : hex
    }
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Adjust color brightness
 */
export function adjustBrightness(color: string, amount: number): string {
    const rgb = parseColor(color)
    if (!rgb) return color

    return rgbToHex(
        rgb.r + amount,
        rgb.g + amount,
        rgb.b + amount
    )
}

/**
 * Create color with alpha
 */
export function colorWithAlpha(color: string, alpha: number): string {
    const rgb = parseColor(color)
    if (!rgb) return color

    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${clamp(alpha, 0, 1)})`
}

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================

/**
 * Validate and sanitize number
 */
export function validateNumber(
    value: unknown,
    min: number,
    max: number,
    fallback: number
): number {
    if (typeof value !== 'number' || isNaN(value)) {
        return fallback
    }
    return clamp(value, min, max)
}

/**
 * Validate and sanitize string
 */
export function validateString(value: unknown, fallback: string): string {
    if (typeof value !== 'string') {
        return fallback
    }
    return value.trim()
}

/**
 * Sanitize CSS color value (prevent XSS)
 */
export function sanitizeColor(color: unknown, fallback: string): string {
    if (typeof color !== 'string') return fallback

    // Allow hex, rgb, rgba, hsl, hsla, and named colors
    const sanitized = color.replace(/[^a-zA-Z0-9#(),.\s%-]/g, '')

    // Validate format
    const validPatterns = [
        /^#[0-9a-fA-F]{3,8}$/,                    // Hex
        /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/, // RGB
        /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/, // RGBA
        /^hsl\(\s*\d+\s*,\s*[\d.]+%\s*,\s*[\d.]+%\s*\)$/,       // HSL
        /^hsla\(\s*\d+\s*,\s*[\d.]+%\s*,\s*[\d.]+%\s*,\s*[\d.]+\s*\)$/, // HSLA
        /^[a-zA-Z]+$/,                            // Named colors
    ]

    const isValid = validPatterns.some(pattern => pattern.test(sanitized))
    return isValid ? sanitized : fallback
}

// ============================================================================
// EASING FUNCTIONS
// ============================================================================

export const easings = {
    linear: (t: number) => t,
    easeInQuad: (t: number) => t * t,
    easeOutQuad: (t: number) => t * (2 - t),
    easeInOutQuad: (t: number) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    easeInCubic: (t: number) => t * t * t,
    easeOutCubic: (t: number) => (--t) * t * t + 1,
    easeInOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
    easeInQuart: (t: number) => t * t * t * t,
    easeOutQuart: (t: number) => 1 - (--t) * t * t * t,
    easeInOutQuart: (t: number) => t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t,
    easeInElastic: (t: number) => {
        const c4 = (2 * Math.PI) / 3
        return t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4)
    },
    easeOutElastic: (t: number) => {
        const c4 = (2 * Math.PI) / 3
        return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1
    },
    easeOutBounce: (t: number) => {
        const n1 = 7.5625
        const d1 = 2.75
        if (t < 1 / d1) return n1 * t * t
        if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75
        if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375
        return n1 * (t -= 2.625 / d1) * t + 0.984375
    },
} as const

export type EasingName = keyof typeof easings

// ============================================================================
// DEBOUNCE & THROTTLE
// ============================================================================

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
): (...args: Parameters<T>) => void {
    let timeoutId: ReturnType<typeof setTimeout> | null = null

    return (...args: Parameters<T>) => {
        if (timeoutId) {
            clearTimeout(timeoutId)
        }
        timeoutId = setTimeout(() => func(...args), wait)
    }
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
): (...args: Parameters<T>) => void {
    let inThrottle: boolean
    let lastFunc: ReturnType<typeof setTimeout>
    let lastRan: number

    return (...args: Parameters<T>) => {
        if (!inThrottle) {
            func(...args)
            lastRan = Date.now()
            inThrottle = true
        } else {
            clearTimeout(lastFunc)
            lastFunc = setTimeout(() => {
                if (Date.now() - lastRan >= limit) {
                    func(...args)
                    lastRan = Date.now()
                }
            }, limit - (Date.now() - lastRan))
        }
    }
}
