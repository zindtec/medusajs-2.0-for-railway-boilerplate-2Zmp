"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

const ANNOUNCEMENT_HEIGHT = 30
const HEADER_HEIGHT = 55

type HeaderScrollContextValue = {
  /** True when user has scrolled past the announcement bar (header sticks to top) */
  isHeaderAtTop: boolean
  /** CSS top value for the fixed header */
  headerTop: string
  /** Padding-top for main content so it sits flush under the header with no gap */
  contentPaddingTop: number
}

const HeaderScrollContext = createContext<HeaderScrollContextValue | null>(null)

export function HeaderScrollProvider({ children }: { children: ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false)

  const updateScrolled = useCallback(() => {
    setIsScrolled(typeof window !== "undefined" && window.scrollY > ANNOUNCEMENT_HEIGHT)
  }, [])

  useEffect(() => {
    updateScrolled()
    window.addEventListener("scroll", updateScrolled)
    return () => window.removeEventListener("scroll", updateScrolled)
  }, [updateScrolled])

  const isHeaderAtTop = isScrolled
  const headerTop = isHeaderAtTop ? "top-0" : "top-[30px]"
  const contentPaddingTop = isHeaderAtTop ? HEADER_HEIGHT : ANNOUNCEMENT_HEIGHT + HEADER_HEIGHT

  return (
    <HeaderScrollContext.Provider
      value={{
        isHeaderAtTop,
        headerTop,
        contentPaddingTop,
      }}
    >
      {children}
    </HeaderScrollContext.Provider>
  )
}

export function useHeaderScroll() {
  const ctx = useContext(HeaderScrollContext)
  if (!ctx) return null
  return ctx
}

export { ANNOUNCEMENT_HEIGHT, HEADER_HEIGHT }
