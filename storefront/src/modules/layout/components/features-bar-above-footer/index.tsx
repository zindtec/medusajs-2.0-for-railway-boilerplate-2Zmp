"use client"

import { usePathname } from "next/navigation"
import FeaturesBar from "@modules/home/components/features-bar"

function isHomepage(pathname: string | null): boolean {
  if (!pathname || pathname === "/") return true
  const segments = pathname.split("/").filter(Boolean)
  return segments.length <= 1
}

export default function FeaturesBarAboveFooter() {
  const pathname = usePathname()
  if (isHomepage(pathname)) return null
  return <FeaturesBar />
}
