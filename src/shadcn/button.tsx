/**
 * SparkButton - Shadcn/ui style button with sparkfx effects
 */

import * as React from 'react'
import { spark } from '../index'
import clsx from 'clsx'

export type SparkEffect =
    | 'bounce' | 'pulse' | 'lift' | 'scale' | 'shake' | 'fade' | 'slide' | 'rotate'
    | 'glow' | 'ripple' | 'magnetic' | 'tilt' | 'elastic' | 'jelly' | 'rubber' | 'morph'

export interface SparkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** The sparkfx effect to apply */
    effect?: SparkEffect
    /** Button variant */
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
    /** Button size */
    size?: 'default' | 'sm' | 'lg' | 'icon'
    /** Effect options */
    effectOptions?: {
        color?: string
        duration?: number
        intensity?: number
    }
}

const buttonVariants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
    outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    link: 'text-primary underline-offset-4 hover:underline',
}

const buttonSizes = {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 rounded-md px-3',
    lg: 'h-11 rounded-md px-8',
    icon: 'h-10 w-10',
}

export const SparkButton = React.forwardRef<HTMLButtonElement, SparkButtonProps>(
    ({ className, variant = 'default', size = 'default', effect = 'lift', effectOptions, children, ...props }, ref) => {
        const buttonRef = React.useRef<HTMLButtonElement>(null)
        const combinedRef = ref || buttonRef

        React.useEffect(() => {
            if (!effect || typeof combinedRef === 'function') return

            const element = combinedRef.current
            if (!element) return

            const effectFn = spark[effect as keyof typeof spark]
            if (typeof effectFn === 'function') {
                const fx = effectFn(effectOptions as any)
                if (fx.className) {
                    element.classList.add(...fx.className.split(' '))
                }
                if (fx.onMouseEnter) {
                    element.addEventListener('mouseenter', fx.onMouseEnter)
                }
                if (fx.onMouseLeave) {
                    element.addEventListener('mouseleave', fx.onMouseLeave)
                }

                return () => {
                    if (fx.className) {
                        element.classList.remove(...fx.className.split(' '))
                    }
                    if (fx.onMouseEnter) {
                        element.removeEventListener('mouseenter', fx.onMouseEnter)
                    }
                    if (fx.onMouseLeave) {
                        element.removeEventListener('mouseleave', fx.onMouseLeave)
                    }
                }
            }
        }, [effect, effectOptions, combinedRef])

        return (
            <button
                ref={combinedRef as React.Ref<HTMLButtonElement>}
                className={clsx(
                    'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                    buttonVariants[variant],
                    buttonSizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </button>
        )
    }
)

SparkButton.displayName = 'SparkButton'
