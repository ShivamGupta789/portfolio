import { useContext } from 'react'
import { ScrollContext } from '@/app/providers/scroll-context'

export function useScroll() {
  const ctx = useContext(ScrollContext)
  if (!ctx) throw new Error('useScroll must be used inside <ScrollProvider>')
  return ctx
}
