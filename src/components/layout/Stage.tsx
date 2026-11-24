import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

/**
 * Full-viewport scene container. Uses svh (stable on iOS when the address bar
 * shows/hides) and safe-area-aware gutters.
 */
export function Stage({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('relative flex min-h-svh w-full flex-col px-safe', className)} {...props} />
}
