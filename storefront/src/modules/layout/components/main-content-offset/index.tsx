"use client"

import { useHeaderScroll } from "@modules/layout/context/header-scroll-context"

export default function MainContentOffset({
  children,
}: {
  children: React.ReactNode
}) {
  const scrollContext = useHeaderScroll()
  // When header is at top-0 (scrolled): pt = 55px. When below announcement: pt = 85px. No gap under header.
  const paddingTop = scrollContext?.contentPaddingTop ?? 85

  return (
    <div style={{ paddingTop: `${paddingTop}px`, paddingBottom: "55px" }}>
      {children}
    </div>
  )
}
