"use client"

import React from "react"

type Props = {
  className?: string
  children?: React.ReactNode
}

/**
 * Renders a link/button that opens the cookie preferences modal when clicked.
 * Use in footer or elsewhere for "Cookie preferences" / "Cookie settings".
 */
export default function CookiePreferencesTrigger({ className, children }: Props) {
  const openPreferences = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("cookie-consent-open-preferences"))
    }
  }

  return (
    <button
      type="button"
      onClick={openPreferences}
      className={className}
    >
      {children ?? "Cookie preferences"}
    </button>
  )
}
