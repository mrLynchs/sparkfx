/**
 * SparkBadge - Shadcn/ui style badge with sparkfx effects
 */

import * as React from 'react'
import clsx from 'clsx'

export type SparkBadgeEffect = 'pulse' | 'glow' | 'shimmer' | 'bounce'

export interface SparkBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Badge variant */
    variant?: 'default' | 'secondary' | 'destructive' | 'outline'
    /** The sparkfx effect to apply */
    effect?: SparkBadgeEffect
}

const badgeVariants = {
    default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
    secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
    destructive: 'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
    outline: 'text-foreground',
}

const effectStyles: Record<SparkBadgeEffect, string> = {
    pulse: 'animate-pulse',
    glow: 'shadow-[0_0_10px_rgba(0,255,163,0.5)]',
    shimmer: 'relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent',
    bounce: 'hover:animate-bounce',
}

export const SparkBadge = React.forwardRef<HTMLDivElement, SparkBadgeProps>(
    ({ className, variant = 'default', effect, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={clsx(
                    'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                    badgeVariants[variant],
                    effect && effectStyles[effect],
                    className
                )}
                {...props}
            />
        )
    }
)

SparkBadge.displayName = 'SparkBadge'
