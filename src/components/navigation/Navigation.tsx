import { useCallback, useState } from 'react'
import { useScroll } from '@/hooks/useScroll'
import { ChapterMenu } from './ChapterMenu'
import { TopBar } from './TopBar'

/** Owns menu state and the scroll lock so open/close/navigate stay in one place. */
export function Navigation() {
  const [open, setOpen] = useState(false)
  const { lock, unlock, scrollTo } = useScroll()

  const openMenu = useCallback(() => {
    lock()
    setOpen(true)
  }, [lock])

  const closeMenu = useCallback(() => {
    unlock()
    setOpen(false)
  }, [unlock])

  const goTo = useCallback(
    (chapterId: string) => {
      closeMenu()
      scrollTo(`#${CSS.escape(chapterId)}`)
    },
    [closeMenu, scrollTo],
  )

  return (
    <>
      <TopBar menuOpen={open} onOpenMenu={openMenu} onHome={() => scrollTo(0)} />
      <ChapterMenu open={open} onClose={closeMenu} onNavigate={goTo} />
    </>
  )
}
