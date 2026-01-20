/**
 * SparkInput - Shadcn/ui style input with sparkfx effects
 */

import * as React from 'react'
import clsx from 'clsx'

export type SparkInputEffect = 'glow' | 'shake' | 'scale'

export interface SparkInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    /** The sparkfx effect to apply on focus */
    effect?: SparkInputEffect
}

const effectStyles: Record<SparkInputEffect, string> = {
    glow: 'focus:shadow-[0_0_15px_rgba(0,255,163,0.4)]',
    shake: 'invalid:animate-[shake_0.5s_ease-in-out]',
    scale: 'focus:scale-[1.02] transition-transform',
}

export const SparkInput = React.forwardRef<HTMLInputElement, SparkInputProps>(
    ({ className, effect, type = 'text', ...props }, ref) => {
        return (
            <input
                type={type}
                ref={ref}
                className={clsx(
                    'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
                    effect && effectStyles[effect],
                    className
                )}
                {...props}
            />
        )
    }
)

SparkInput.displayName = 'SparkInput'
