/**
 * sparkfx Tailwind CSS Plugin
 * Add micro-interaction effects as Tailwind utilities
 * 
 * @example
 * // tailwind.config.js
 * module.exports = {
 *   plugins: [require('sparkfx/tailwind')]
 * }
 * 
 * // Usage in HTML/JSX
 * <button class="spark-bounce hover:spark-glow">Click me</button>
 */

const sparkEffects = {
    // Basic effects
    bounce: {
        transition: 'transform 300ms ease-out',
        '&:hover': {
            transform: 'translateY(-8px)',
        },
    },
    pulse: {
        animation: 'spark-pulse 2s ease-in-out infinite',
    },
    lift: {
        transition: 'transform 300ms ease-out, box-shadow 300ms ease-out',
        '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 10px 20px rgba(0, 0, 0, 0.15)',
        },
    },
    scale: {
        transition: 'transform 300ms ease-out',
        '&:hover': {
            transform: 'scale(1.05)',
        },
    },
    shake: {
        '&:hover': {
            animation: 'spark-shake 0.5s ease-in-out',
        },
    },
    fade: {
        transition: 'opacity 300ms ease-out',
        '&:hover': {
            opacity: '0.8',
        },
    },
    slide: {
        transition: 'transform 300ms ease-out',
        '&:hover': {
            transform: 'translateX(8px)',
        },
    },
    rotate: {
        transition: 'transform 300ms ease-out',
        '&:hover': {
            transform: 'rotate(5deg)',
        },
    },
    // Premium effects
    glow: {
        transition: 'box-shadow 300ms ease-out',
        '&:hover': {
            boxShadow: '0 0 20px rgba(0, 255, 163, 0.5), 0 0 40px rgba(0, 255, 163, 0.3)',
        },
    },
    ripple: {
        position: 'relative',
        overflow: 'hidden',
    },
    magnetic: {
        transition: 'transform 200ms ease-out',
    },
    tilt: {
        transition: 'transform 300ms ease-out',
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        '&:hover': {
            transform: 'perspective(1000px) rotateX(5deg) rotateY(5deg)',
        },
    },
    elastic: {
        transition: 'transform 400ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        '&:hover': {
            transform: 'scale(1.1)',
        },
    },
    jelly: {
        '&:hover': {
            animation: 'spark-jelly 0.5s ease-in-out',
        },
    },
    rubber: {
        '&:hover': {
            animation: 'spark-rubber 0.5s ease-in-out',
        },
    },
    morph: {
        transition: 'border-radius 300ms ease-out',
        '&:hover': {
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
        },
    },
    // Visual effects
    glitch: {
        position: 'relative',
        '&:hover': {
            animation: 'spark-glitch 0.3s ease-in-out infinite',
        },
    },
    blur: {
        transition: 'filter 300ms ease-out',
        '&:hover': {
            filter: 'blur(2px)',
        },
    },
    neon: {
        textShadow: '0 0 5px currentColor, 0 0 10px currentColor, 0 0 20px currentColor',
    },
    glass: {
        backdropFilter: 'blur(10px)',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    shimmer: {
        position: 'relative',
        overflow: 'hidden',
        '&::after': {
            content: '""',
            position: 'absolute',
            top: '0',
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
            animation: 'spark-shimmer 2s infinite',
        },
    },
    gradient: {
        backgroundSize: '200% 200%',
        animation: 'spark-gradient 3s ease infinite',
    },
    spotlight: {
        position: 'relative',
        overflow: 'hidden',
    },
    hologram: {
        background: 'linear-gradient(45deg, rgba(255, 0, 128, 0.3), rgba(0, 255, 255, 0.3), rgba(255, 255, 0, 0.3))',
        backgroundSize: '400% 400%',
        animation: 'spark-hologram 3s ease infinite',
    },
}

const sparkKeyframes = {
    'spark-pulse': {
        '0%, 100%': { transform: 'scale(1)' },
        '50%': { transform: 'scale(1.05)' },
    },
    'spark-shake': {
        '0%, 100%': { transform: 'translateX(0)' },
        '25%': { transform: 'translateX(-5px)' },
        '50%': { transform: 'translateX(5px)' },
        '75%': { transform: 'translateX(-5px)' },
    },
    'spark-jelly': {
        '0%, 100%': { transform: 'scale(1, 1)' },
        '25%': { transform: 'scale(0.9, 1.1)' },
        '50%': { transform: 'scale(1.1, 0.9)' },
        '75%': { transform: 'scale(0.95, 1.05)' },
    },
    'spark-rubber': {
        '0%': { transform: 'scale(1, 1)' },
        '30%': { transform: 'scale(1.25, 0.75)' },
        '40%': { transform: 'scale(0.75, 1.25)' },
        '50%': { transform: 'scale(1.15, 0.85)' },
        '65%': { transform: 'scale(0.95, 1.05)' },
        '75%': { transform: 'scale(1.05, 0.95)' },
        '100%': { transform: 'scale(1, 1)' },
    },
    'spark-glitch': {
        '0%, 100%': { transform: 'translate(0)' },
        '20%': { transform: 'translate(-2px, 2px)' },
        '40%': { transform: 'translate(-2px, -2px)' },
        '60%': { transform: 'translate(2px, 2px)' },
        '80%': { transform: 'translate(2px, -2px)' },
    },
    'spark-shimmer': {
        '0%': { left: '-100%' },
        '100%': { left: '100%' },
    },
    'spark-gradient': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' },
    },
    'spark-hologram': {
        '0%': { backgroundPosition: '0% 50%' },
        '50%': { backgroundPosition: '100% 50%' },
        '100%': { backgroundPosition: '0% 50%' },
    },
}

/**
 * Tailwind CSS Plugin for sparkfx
 * Use with: plugins: [require('sparkfx/tailwind')]
 */
export function sparkfxPlugin(api: { addUtilities: Function; addBase: Function }) {
    const { addUtilities, addBase } = api

    // Add keyframes
    addBase({
        '@keyframes spark-pulse': sparkKeyframes['spark-pulse'],
        '@keyframes spark-shake': sparkKeyframes['spark-shake'],
        '@keyframes spark-jelly': sparkKeyframes['spark-jelly'],
        '@keyframes spark-rubber': sparkKeyframes['spark-rubber'],
        '@keyframes spark-glitch': sparkKeyframes['spark-glitch'],
        '@keyframes spark-shimmer': sparkKeyframes['spark-shimmer'],
        '@keyframes spark-gradient': sparkKeyframes['spark-gradient'],
        '@keyframes spark-hologram': sparkKeyframes['spark-hologram'],
    })

    // Add utilities
    const utilities: Record<string, unknown> = {}
    for (const [name, styles] of Object.entries(sparkEffects)) {
        utilities[`.spark-${name}`] = styles
    }
    addUtilities(utilities)
}

// CommonJS compatibility
module.exports = sparkfxPlugin
module.exports.sparkfxPlugin = sparkfxPlugin
export default sparkfxPlugin
