/**
 * SparkCard - Shadcn/ui style card with sparkfx effects
 */

import * as React from 'react'
import { spark } from '../index'
import clsx from 'clsx'

export type SparkCardEffect = 'lift' | 'glow' | 'tilt' | 'scale' | 'glass' | 'shimmer'

export interface SparkCardProps extends React.HTMLAttributes<HTMLDivElement> {
    /** The sparkfx effect to apply */
    effect?: SparkCardEffect
    /** Effect options */
    effectOptions?: {
        color?: string
        duration?: number
        intensity?: number
    }
}

export const SparkCard = React.forwardRef<HTMLDivElement, SparkCardProps>(
    ({ className, effect = 'lift', effectOptions, children, ...props }, ref) => {
        const cardRef = React.useRef<HTMLDivElement>(null)
        const combinedRef = ref || cardRef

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
                if (fx.onMouseMove) {
                    element.addEventListener('mousemove', fx.onMouseMove)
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
                    if (fx.onMouseMove) {
                        element.removeEventListener('mousemove', fx.onMouseMove)
                    }
                }
            }
        }, [effect, effectOptions, combinedRef])

        return (
            <div
                ref={combinedRef as React.Ref<HTMLDivElement>}
                className={clsx(
                    'rounded-lg border bg-card text-card-foreground shadow-sm',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        )
    }
)

SparkCard.displayName = 'SparkCard'

// Card sub-components
export const SparkCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={clsx('flex flex-col space-y-1.5 p-6', className)} {...props} />
    )
)
SparkCardHeader.displayName = 'SparkCardHeader'

export const SparkCardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h3 ref={ref} className={clsx('text-2xl font-semibold leading-none tracking-tight', className)} {...props} />
    )
)
SparkCardTitle.displayName = 'SparkCardTitle'

export const SparkCardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
    ({ className, ...props }, ref) => (
        <p ref={ref} className={clsx('text-sm text-muted-foreground', className)} {...props} />
    )
)
SparkCardDescription.displayName = 'SparkCardDescription'

export const SparkCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={clsx('p-6 pt-0', className)} {...props} />
    )
)
SparkCardContent.displayName = 'SparkCardContent'

export const SparkCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={clsx('flex items-center p-6 pt-0', className)} {...props} />
    )
)
SparkCardFooter.displayName = 'SparkCardFooter'
