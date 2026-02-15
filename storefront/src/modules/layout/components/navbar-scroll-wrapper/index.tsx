"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { useHeaderScroll } from "@modules/layout/context/header-scroll-context"

function isHomepage(pathname: string | null): boolean {
  if (!pathname || pathname === "/") return true
  // Homepage is /{countryCode} with no other segments (e.g. /us, /gb)
  const segments = pathname.split("/").filter(Boolean)
  return segments.length <= 1
}

export default function NavbarScrollWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const scrollContext = useHeaderScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const isHome = isHomepage(pathname)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // When scrolled past announcement bar: stick to viewport top (no gap). Otherwise below announcement.
  const fixedTop = scrollContext?.headerTop ?? "top-[30px]"

  // Homepage only: transparent when not scrolled, black when scrolled
  const homeBgClass = isScrolled ? "bg-black shadow-lg" : "bg-transparent"

  // All pages except homepage: always black background
  if (!isHome) {
    return (
      <header
        className={`fixed left-0 right-0 z-40 text-white bg-black shadow-lg ${fixedTop}`}
        aria-label="Main header"
      >
        <div className="flex items-center h-[55px]">{children}</div>
      </header>
    )
  }

  // Homepage: transparent at top, black when scrolled
  return (
    <header
      aria-label="Main header"
      className={`fixed left-0 right-0 z-40 text-white ${homeBgClass} ${fixedTop}`}
    >
      <div className="flex items-center h-[55px]">{children}</div>
    </header>
  )
}
