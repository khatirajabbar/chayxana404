import { useEffect, useRef, type ReactNode } from 'react'

// The title of a page inside an episode. When the page opens, it scrolls to the top and moves
// the keyboard there. Otherwise you would stay at the bottom, where the last button was.
export function PageTitle({ children }: { children: ReactNode }) {
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    title.current?.focus()
  }, [])

  // tabIndex -1: our code can focus it, but the Tab key skips it.
  return (
    <h1 ref={title} tabIndex={-1}>
      {children}
    </h1>
  )
}
