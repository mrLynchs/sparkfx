/**
 * sparkfx Accessibility Module
 * Comprehensive a11y support for animations and effects
 * 
 * @module core/a11y
 * @version 1.2.0
 */

import { isBrowser } from './utils'
import { configManager } from './config'

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface A11yOptions {
    /** Announce effect to screen readers */
    announce?: boolean

    /** Custom announcement message */
    announceMessage?: string

    /** Role attribute for element */
    role?: string

    /** Label for the effect */
    label?: string

    /** Is element focusable */
    focusable?: boolean

    /** Reduced motion alternative */
    reducedMotionAlternative?: 'none' | 'fade' | 'simple'
}

export interface A11yState {
    prefersReducedMotion: boolean
    prefersHighContrast: boolean
    screenReaderActive: boolean
}

// ============================================================================
// MEDIA QUERY DETECTION
// ============================================================================

let cachedState: A11yState | null = null

/**
 * Get current accessibility state
 */
export function getA11yState(): A11yState {
    if (!isBrowser()) {
        return {
            prefersReducedMotion: false,
            prefersHighContrast: false,
            screenReaderActive: false,
        }
    }

    // Return cached state if available
    if (cachedState) return cachedState

    cachedState = {
        prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        prefersHighContrast: window.matchMedia('(prefers-contrast: more)').matches,
        screenReaderActive: detectScreenReader(),
    }

    return cachedState
}

/**
 * Detect if screen reader is likely active
 */
function detectScreenReader(): boolean {
    if (!isBrowser()) return false

    // Check for common screen reader indicators
    const indicators = [
        // NVDA
        document.querySelector('[data-nvda]'),
        // JAWS
        window.hasOwnProperty('JAWS'),
        // VoiceOver (iOS/macOS)
        document.querySelector('.voiceover-detected'),
        // Check for focus-visible polyfill (often used with screen readers)
        document.documentElement.classList.contains('js-focus-visible'),
    ]

    return indicators.some(Boolean)
}

/**
 * Clear cached accessibility state
 */
export function clearA11yCache(): void {
    cachedState = null
}

// ============================================================================
// MEDIA QUERY LISTENERS
// ============================================================================

type A11yChangeCallback = (state: A11yState) => void
const listeners = new Set<A11yChangeCallback>()

/**
 * Subscribe to accessibility preference changes
 */
export function onA11yChange(callback: A11yChangeCallback): () => void {
    if (!isBrowser()) return () => { }

    listeners.add(callback)

    // Set up media query listeners on first subscriber
    if (listeners.size === 1) {
        setupMediaQueryListeners()
    }

    return () => {
        listeners.delete(callback)
    }
}

function setupMediaQueryListeners(): void {
    if (!isBrowser()) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const contrastQuery = window.matchMedia('(prefers-contrast: more)')

    const handleChange = () => {
        clearA11yCache()
        const state = getA11yState()
        listeners.forEach(callback => callback(state))
    }

    motionQuery.addEventListener('change', handleChange)
    contrastQuery.addEventListener('change', handleChange)
}

// ============================================================================
// REDUCED MOTION HANDLING
// ============================================================================

/**
 * Check if animations should be reduced
 */
export function shouldReduceMotion(): boolean {
    const config = configManager.get()

    if (!config.respectMotionPreference) {
        return false
    }

    return getA11yState().prefersReducedMotion
}

/**
 * Get reduced motion CSS for an animation
 */
export function getReducedMotionCSS(alternative: 'none' | 'fade' | 'simple' = 'fade'): string {
    switch (alternative) {
        case 'none':
            return 'animation: none !important; transition: none !important;'
        case 'fade':
            return 'animation: none !important; transition: opacity 200ms ease !important;'
        case 'simple':
            return 'animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;'
        default:
            return ''
    }
}

/**
 * Apply reduced motion styles to element
 */
export function applyReducedMotion(
    element: HTMLElement,
    alternative: 'none' | 'fade' | 'simple' = 'fade'
): void {
    if (!shouldReduceMotion()) return

    const css = getReducedMotionCSS(alternative)
    element.style.cssText += css
    element.setAttribute('data-spark-reduced-motion', 'true')
}

// ============================================================================
// SCREEN READER ANNOUNCEMENTS
// ============================================================================

let announcer: HTMLElement | null = null

/**
 * Create announcer element for screen readers
 */
function getAnnouncer(): HTMLElement {
    if (!isBrowser()) {
        throw new Error('Cannot create announcer in non-browser environment')
    }

    if (announcer && document.body.contains(announcer)) {
        return announcer
    }

    announcer = document.createElement('div')
    announcer.setAttribute('aria-live', 'polite')
    announcer.setAttribute('aria-atomic', 'true')
    announcer.setAttribute('role', 'status')
    announcer.className = 'spark-a11y-announcer'

    // Visually hidden but accessible to screen readers
    Object.assign(announcer.style, {
        position: 'absolute',
        width: '1px',
        height: '1px',
        padding: '0',
        margin: '-1px',
        overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)',
        whiteSpace: 'nowrap',
        border: '0',
    })

    document.body.appendChild(announcer)
    return announcer
}

/**
 * Announce message to screen readers
 */
export function announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    if (!isBrowser()) return

    const config = configManager.get()
    if (!config.a11y) return

    const announcerEl = getAnnouncer()
    announcerEl.setAttribute('aria-live', priority)

    // Clear and set message (triggers announcement)
    announcerEl.textContent = ''

    // Use setTimeout to ensure the DOM update is processed
    setTimeout(() => {
        announcerEl.textContent = message
    }, 100)
}

/**
 * Get default announcement for effect
 */
export function getEffectAnnouncement(effectName: string): string {
    const announcements: Record<string, string> = {
        bounce: 'Element bounced',
        glow: 'Element is glowing',
        pulse: 'Element is pulsing',
        shake: 'Element shook',
        confetti: 'Celebration animation played',
        sparkle: 'Sparkle effect activated',
        firework: 'Firework animation played',
        typewriter: 'Text typing animation',
        reveal: 'Content revealed',
    }

    return announcements[effectName] || `${effectName} effect activated`
}

// ============================================================================
// FOCUS MANAGEMENT
// ============================================================================

/**
 * Make element focusable
 */
export function makeFocusable(element: HTMLElement): void {
    if (!element.hasAttribute('tabindex')) {
        element.setAttribute('tabindex', '0')
    }
}

/**
 * Add keyboard activation support
 */
export function addKeyboardSupport(
    element: HTMLElement,
    handler: (event: KeyboardEvent) => void
): () => void {
    const keyHandler = (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            handler(event)
        }
    }

    element.addEventListener('keydown', keyHandler)

    return () => {
        element.removeEventListener('keydown', keyHandler)
    }
}

/**
 * Create focus trap for modals/dialogs
 */
export function createFocusTrap(container: HTMLElement): {
    activate: () => void
    deactivate: () => void
} {
    let previouslyFocused: HTMLElement | null = null

    const focusableSelectors = [
        'button',
        '[href]',
        'input',
        'select',
        'textarea',
        '[tabindex]:not([tabindex="-1"])',
    ].join(', ')

    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key !== 'Tab') return

        const focusableElements = container.querySelectorAll<HTMLElement>(focusableSelectors)
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault()
            lastElement?.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault()
            firstElement?.focus()
        }
    }

    return {
        activate() {
            previouslyFocused = document.activeElement as HTMLElement
            container.addEventListener('keydown', handleKeyDown)

            const firstFocusable = container.querySelector<HTMLElement>(focusableSelectors)
            firstFocusable?.focus()
        },
        deactivate() {
            container.removeEventListener('keydown', handleKeyDown)
            previouslyFocused?.focus()
        },
    }
}

// ============================================================================
// ARIA ATTRIBUTES
// ============================================================================

/**
 * Apply accessibility attributes to element
 */
export function applyA11yAttributes(element: HTMLElement, options: A11yOptions): void {
    if (options.role) {
        element.setAttribute('role', options.role)
    }

    if (options.label) {
        element.setAttribute('aria-label', options.label)
    }

    if (options.focusable) {
        makeFocusable(element)
    }

    // Add data attribute for styling hooks
    element.setAttribute('data-spark-a11y', 'true')
}

/**
 * Apply effect with accessibility support
 */
export function wrapWithA11y<T>(
    effectFn: () => T,
    element: HTMLElement,
    effectName: string,
    options: A11yOptions = {}
): T {
    const config = configManager.get()

    // Apply reduced motion if needed
    if (shouldReduceMotion()) {
        applyReducedMotion(element, options.reducedMotionAlternative)
    }

    // Apply ARIA attributes
    if (config.a11y) {
        applyA11yAttributes(element, options)
    }

    // Execute effect
    const result = effectFn()

    // Announce if configured
    if (options.announce && config.a11y) {
        const message = options.announceMessage || getEffectAnnouncement(effectName)
        announce(message)
    }

    return result
}

// ============================================================================
// HIGH CONTRAST SUPPORT
// ============================================================================

/**
 * Check if high contrast mode is active
 */
export function isHighContrastMode(): boolean {
    return getA11yState().prefersHighContrast
}

/**
 * Get high contrast safe color
 */
export function getHighContrastColor(color: string, fallback: string): string {
    if (!isHighContrastMode()) return color

    // In high contrast mode, use system colors
    const highContrastColors: Record<string, string> = {
        primary: 'CanvasText',
        secondary: 'LinkText',
        background: 'Canvas',
        border: 'CanvasText',
    }

    return highContrastColors[color] || fallback
}
