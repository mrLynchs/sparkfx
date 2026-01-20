/**
 * sparkfx Presets
 * Pre-configured effect combinations for common use cases
 * 
 * @module core/presets
 * @version 1.2.0
 */

import { SparkEffectResult } from './types'

// ============================================================================
// TYPES
// ============================================================================

export interface PresetConfig {
    name: string
    description: string
    effects: string[]
    defaultOptions?: Record<string, unknown>
}

export interface Preset {
    /** Apply all preset effects to an element */
    apply: (element: HTMLElement) => void

    /** Get preset effects as an array */
    getEffects: () => string[]

    /** Get CSS classes for the preset */
    getClasses: () => string
}

// ============================================================================
// PRESET DEFINITIONS
// ============================================================================

export const presetConfigs: Record<string, PresetConfig> = {
    gaming: {
        name: 'Gaming',
        description: 'High-energy effects for gaming interfaces',
        effects: ['neon', 'glitch', 'glow', 'shake'],
        defaultOptions: {
            neon: { color: '#00ff00' },
            glow: { color: '#ff00ff', spread: 30 },
        },
    },

    minimal: {
        name: 'Minimal',
        description: 'Subtle, professional effects',
        effects: ['lift', 'fade', 'scale'],
        defaultOptions: {
            lift: { distance: 4 },
            scale: { factor: 1.02 },
        },
    },

    playful: {
        name: 'Playful',
        description: 'Fun and bouncy effects for engaging UIs',
        effects: ['bounce', 'jelly', 'elastic', 'confetti'],
        defaultOptions: {
            bounce: { height: 12 },
            jelly: { intensity: 0.8 },
        },
    },

    corporate: {
        name: 'Corporate',
        description: 'Professional and clean effects',
        effects: ['lift', 'glass', 'fade'],
        defaultOptions: {
            lift: { distance: 2, shadow: true },
            glass: { blur: 10 },
        },
    },

    retro: {
        name: 'Retro',
        description: 'Nostalgic 80s/90s style effects',
        effects: ['glitch', 'neon', 'shimmer'],
        defaultOptions: {
            neon: { color: '#ff0080' },
            glitch: { intensity: 0.5 },
        },
    },

    futuristic: {
        name: 'Futuristic',
        description: 'Sci-fi inspired holographic effects',
        effects: ['hologram', 'aurora', 'glass', 'glow'],
        defaultOptions: {
            hologram: { opacity: 0.8 },
            aurora: { colors: ['#00ffa3', '#00d4ff', '#a855f7'] },
        },
    },

    elegant: {
        name: 'Elegant',
        description: 'Sophisticated and luxurious effects',
        effects: ['shimmer', 'glow', 'lift', 'glass'],
        defaultOptions: {
            shimmer: { color: 'rgba(255, 215, 0, 0.3)' },
            glow: { color: '#ffd700', spread: 20 },
        },
    },

    dark: {
        name: 'Dark Mode',
        description: 'Effects optimized for dark themes',
        effects: ['glow', 'neon', 'glass', 'aurora'],
        defaultOptions: {
            glow: { color: '#00ffa3' },
            glass: { blur: 20, opacity: 0.1 },
        },
    },
}

// ============================================================================
// PRESET CLASSES
// ============================================================================

/**
 * Generate CSS classes for a preset
 */
export function getPresetClasses(presetName: string): string {
    const config = presetConfigs[presetName]
    if (!config) return ''

    return config.effects.map(effect => `spark-${effect}`).join(' ')
}

/**
 * Get all available preset names
 */
export function getPresetNames(): string[] {
    return Object.keys(presetConfigs)
}

/**
 * Get preset configuration
 */
export function getPresetConfig(name: string): PresetConfig | undefined {
    return presetConfigs[name]
}

// ============================================================================
// PRESET OBJECT
// ============================================================================

export const presets = {
    gaming: {
        name: 'Gaming',
        classes: 'spark-neon spark-glitch spark-glow',
    },
    minimal: {
        name: 'Minimal',
        classes: 'spark-lift spark-fade spark-scale',
    },
    playful: {
        name: 'Playful',
        classes: 'spark-bounce spark-jelly spark-elastic',
    },
    corporate: {
        name: 'Corporate',
        classes: 'spark-lift spark-glass spark-fade',
    },
    retro: {
        name: 'Retro',
        classes: 'spark-glitch spark-neon spark-shimmer',
    },
    futuristic: {
        name: 'Futuristic',
        classes: 'spark-hologram spark-aurora spark-glass spark-glow',
    },
    elegant: {
        name: 'Elegant',
        classes: 'spark-shimmer spark-glow spark-lift spark-glass',
    },
    dark: {
        name: 'Dark',
        classes: 'spark-glow spark-neon spark-glass spark-aurora',
    },
} as const

export type PresetName = keyof typeof presets

export default presets
