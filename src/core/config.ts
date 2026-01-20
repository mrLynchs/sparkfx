/**
 * sparkfx Configuration System
 * Global configuration management with type safety
 * 
 * @module core/config
 * @version 1.2.0
 */

// ============================================================================
// TYPES
// ============================================================================

export interface SparkConfig {
    /** Enable GPU acceleration for animations (default: true) */
    gpuAcceleration: boolean
    
    /** Respect prefers-reduced-motion setting (default: true) */
    respectMotionPreference: boolean
    
    /** Enable lazy loading with Intersection Observer (default: true) */
    lazyLoad: boolean
    
    /** Automatically cleanup effects on element removal (default: true) */
    cleanupOnUnmount: boolean
    
    /** Default animation duration in ms (default: 300) */
    defaultDuration: number
    
    /** Default easing function (default: 'ease-out') */
    defaultEasing: string
    
    /** Enable debug logging (default: false) */
    debug: boolean
    
    /** Theme mode: 'auto' | 'light' | 'dark' (default: 'auto') */
    theme: 'auto' | 'light' | 'dark'
    
    /** Enable accessibility features (default: true) */
    a11y: boolean
    
    /** Custom CSS variable prefix (default: 'spark') */
    cssPrefix: string
}

export type PartialSparkConfig = Partial<SparkConfig>

// ============================================================================
// DEFAULT CONFIGURATION
// ============================================================================

const DEFAULT_CONFIG: SparkConfig = {
    gpuAcceleration: true,
    respectMotionPreference: true,
    lazyLoad: true,
    cleanupOnUnmount: true,
    defaultDuration: 300,
    defaultEasing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    debug: false,
    theme: 'auto',
    a11y: true,
    cssPrefix: 'spark',
}

// ============================================================================
// CONFIGURATION MANAGER
// ============================================================================

class ConfigManager {
    private config: SparkConfig
    private listeners: Set<(config: SparkConfig) => void> = new Set()
    private initialized = false

    constructor() {
        this.config = { ...DEFAULT_CONFIG }
    }

    /**
     * Initialize configuration with custom options
     */
    init(options: PartialSparkConfig = {}): void {
        if (this.initialized && this.config.debug) {
            console.warn('[sparkfx] Config already initialized. Use update() to modify.')
        }
        
        this.config = this.mergeConfig(DEFAULT_CONFIG, options)
        this.initialized = true
        this.injectCSSVariables()
        this.notifyListeners()
        
        if (this.config.debug) {
            console.log('[sparkfx] Config initialized:', this.config)
        }
    }

    /**
     * Update configuration (partial update supported)
     */
    update(options: PartialSparkConfig): void {
        const oldConfig = { ...this.config }
        this.config = this.mergeConfig(this.config, options)
        
        // Re-inject CSS variables if relevant options changed
        if (
            oldConfig.cssPrefix !== this.config.cssPrefix ||
            oldConfig.defaultDuration !== this.config.defaultDuration ||
            oldConfig.defaultEasing !== this.config.defaultEasing
        ) {
            this.injectCSSVariables()
        }
        
        this.notifyListeners()
        
        if (this.config.debug) {
            console.log('[sparkfx] Config updated:', this.config)
        }
    }

    /**
     * Get current configuration
     */
    get(): Readonly<SparkConfig> {
        return Object.freeze({ ...this.config })
    }

    /**
     * Get a specific config value
     */
    getValue<K extends keyof SparkConfig>(key: K): SparkConfig[K] {
        return this.config[key]
    }

    /**
     * Reset configuration to defaults
     */
    reset(): void {
        this.config = { ...DEFAULT_CONFIG }
        this.injectCSSVariables()
        this.notifyListeners()
        
        if (this.config.debug) {
            console.log('[sparkfx] Config reset to defaults')
        }
    }

    /**
     * Subscribe to configuration changes
     */
    onChange(listener: (config: SparkConfig) => void): () => void {
        this.listeners.add(listener)
        return () => this.listeners.delete(listener)
    }

    /**
     * Check if user prefers reduced motion
     */
    prefersReducedMotion(): boolean {
        if (typeof window === 'undefined') return false
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }

    /**
     * Get current theme based on config and system preference
     */
    getCurrentTheme(): 'light' | 'dark' {
        if (this.config.theme !== 'auto') {
            return this.config.theme
        }
        
        if (typeof window === 'undefined') return 'dark'
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    /**
     * Check if animations should run
     */
    shouldAnimate(): boolean {
        if (this.config.respectMotionPreference && this.prefersReducedMotion()) {
            return false
        }
        return true
    }

    // ========================================================================
    // PRIVATE METHODS
    // ========================================================================

    private mergeConfig(base: SparkConfig, updates: PartialSparkConfig): SparkConfig {
        const merged = { ...base }
        
        for (const key of Object.keys(updates) as (keyof SparkConfig)[]) {
            if (updates[key] !== undefined) {
                (merged as Record<string, unknown>)[key] = updates[key]
            }
        }
        
        return merged
    }

    private notifyListeners(): void {
        const frozenConfig = this.get()
        this.listeners.forEach(listener => {
            try {
                listener(frozenConfig)
            } catch (error) {
                if (this.config.debug) {
                    console.error('[sparkfx] Config listener error:', error)
                }
            }
        })
    }

    private injectCSSVariables(): void {
        if (typeof document === 'undefined') return

        const prefix = this.config.cssPrefix
        const styleId = `${prefix}-config-vars`
        
        // Remove existing style element
        const existing = document.getElementById(styleId)
        if (existing) {
            existing.remove()
        }

        const style = document.createElement('style')
        style.id = styleId
        style.textContent = `
:root {
    --${prefix}-primary: #00ffa3;
    --${prefix}-secondary: #00d4ff;
    --${prefix}-accent: #a855f7;
    --${prefix}-pink: #ff6b9d;
    
    --${prefix}-duration-fast: 150ms;
    --${prefix}-duration-base: ${this.config.defaultDuration}ms;
    --${prefix}-duration-slow: 500ms;
    
    --${prefix}-easing-smooth: ${this.config.defaultEasing};
    --${prefix}-easing-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
    --${prefix}-easing-elastic: cubic-bezier(0.175, 0.885, 0.32, 1.275);
    --${prefix}-easing-spring: cubic-bezier(0.5, 1.5, 0.5, 1);
}
`
        document.head.appendChild(style)
    }
}

// ============================================================================
// SINGLETON EXPORT
// ============================================================================

export const configManager = new ConfigManager()

/**
 * Configure sparkfx globally
 * 
 * @example
 * import { config } from 'sparkfx'
 * 
 * config({
 *   defaultDuration: 400,
 *   theme: 'dark',
 *   debug: true
 * })
 */
export function config(options: PartialSparkConfig): void {
    configManager.init(options)
}

/**
 * Update sparkfx configuration
 */
export function updateConfig(options: PartialSparkConfig): void {
    configManager.update(options)
}

/**
 * Get current configuration
 */
export function getConfig(): Readonly<SparkConfig> {
    return configManager.get()
}

/**
 * Set theme mode
 */
export function setTheme(theme: 'auto' | 'light' | 'dark'): void {
    configManager.update({ theme })
}

/**
 * Subscribe to theme changes
 */
export function onThemeChange(callback: (theme: 'light' | 'dark') => void): () => void {
    if (typeof window === 'undefined') return () => {}
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => callback(configManager.getCurrentTheme())
    
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
}
