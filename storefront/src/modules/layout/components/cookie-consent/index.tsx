"use client"

import { Dialog, Transition } from "@headlessui/react"
import { Checkbox, Label } from "@medusajs/ui"
import React, { Fragment, useCallback, useEffect, useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import {
  COOKIE_CATEGORIES,
  COOKIE_CONSENT_STORAGE_KEY,
  CookieConsentState,
  DEFAULT_CONSENT,
} from "./constants"

/** Cookie icon – circle with chips, modern outline style for banner and modal */
function CookieIcon({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="8.5" cy="9.5" r="1.25" fill="currentColor" />
      <circle cx="15" cy="8" r="1.25" fill="currentColor" />
      <circle cx="10" cy="14" r="1.25" fill="currentColor" />
      <circle cx="16" cy="13" r="1.25" fill="currentColor" />
      <circle cx="13" cy="16" r="1" fill="currentColor" />
    </svg>
  )
}

function getStoredConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CookieConsentState
    if (
      typeof parsed.necessary === "boolean" &&
      typeof parsed.functional === "boolean" &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.advertising === "boolean"
    ) {
      return parsed
    }
  } catch {
    // ignore
  }
  return null
}

function saveConsent(state: CookieConsentState) {
  if (typeof window === "undefined") return
  const toStore = {
    ...state,
    timestamp: new Date().toISOString(),
  }
  localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(toStore))
}

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [preferences, setPreferences] = useState<CookieConsentState>({
    ...DEFAULT_CONSENT,
  })

  const loadConsent = useCallback(() => {
    const stored = getStoredConsent()
    if (stored) {
      setShowBanner(false)
      setPreferences(stored)
    } else {
      setShowBanner(true)
      setPreferences({ ...DEFAULT_CONSENT })
    }
  }, [])

  useEffect(() => {
    loadConsent()
  }, [loadConsent])

  useEffect(() => {
    const open = () => setShowPreferences(true)
    window.addEventListener("cookie-consent-open-preferences", open)
    return () => window.removeEventListener("cookie-consent-open-preferences", open)
  }, [])

  const acceptAll = useCallback(() => {
    const state: CookieConsentState = {
      necessary: true,
      functional: true,
      analytics: true,
      advertising: true,
    }
    saveConsent(state)
    setPreferences(state)
    setShowBanner(false)
    setShowPreferences(false)
  }, [])

  const acceptSelected = useCallback(() => {
    const state: CookieConsentState = {
      ...preferences,
      necessary: true,
    }
    saveConsent(state)
    setShowBanner(false)
    setShowPreferences(false)
  }, [preferences])

  const openPreferences = useCallback(() => {
    setShowPreferences(true)
  }, [])

  const setCategory = useCallback((key: keyof CookieConsentState, value: boolean) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }, [])

  if (!showBanner && !showPreferences) return null

  return (
    <>
      {/* Bottom cookie banner – dark, professional, GDPR-style */}
      {showBanner && (
        <div
          className="fixed bottom-0 left-0 right-0 z-[100] bg-black text-white"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="mx-auto max-w-[var(--container-xl)] px-4 py-4 sm:py-5 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3 sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white" aria-hidden>
                  <CookieIcon size={22} />
                </div>
                <p className="text-sm leading-relaxed text-white/95 sm:text-base">
                  This website uses cookies (necessary, functional, advertising and
                  analytical) to ensure a better experience.{" "}
                <LocalizedClientLink
                  href="/privacy"
                  className="underline hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50 rounded"
                >
                  Privacy Policy
                </LocalizedClientLink>
                </p>
              </div>
              <div className="flex shrink-0 items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="rounded-md border border-white/80 bg-transparent px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  My preferences
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="rounded-md bg-white px-4 py-2.5 text-sm font-medium text-black transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  Accept all
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preferences modal */}
      <Transition show={showPreferences} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-[110]"
          onClose={() => setShowPreferences(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-200"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-150"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-2xl transform rounded-xl bg-black/30 p-6 text-left text-white shadow-none backdrop-blur-[4.3px] transition-all sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <Dialog.Title className="flex items-center gap-3 text-lg font-semibold leading-tight sm:text-xl">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                        <CookieIcon size={22} />
                      </span>
                      Choose type of cookies you accept
                    </Dialog.Title>
                    <button
                      type="button"
                      onClick={() => setShowPreferences(false)}
                      className="rounded p-1 text-white/80 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                      aria-label="Close"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <p className="mt-3 text-sm text-white/85 leading-relaxed">
                    This website may store or retrieve information on your browser. It is primarily used to make the site work the way you expect it to. The information generally does not identify you directly. For more details, see our{" "}
                    <LocalizedClientLink href="/privacy" className="underline hover:text-white">
                      Privacy Policy
                    </LocalizedClientLink>
                    .
                  </p>

                  <div className="mt-6 space-y-5">
                    {COOKIE_CATEGORIES.map((cat) => (
                      <div key={cat.id} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id={`cookie-${cat.id}`}
                            checked={!!preferences[cat.id as keyof CookieConsentState]}
                            onCheckedChange={(checked) =>
                              !cat.required &&
                              setCategory(cat.id as keyof CookieConsentState, !!checked)
                            }
                            disabled={cat.required}
                            className="mt-0.5 border-white/40 [&>div]:border-white/40 group-data-[state=checked]:[&>div]:!bg-emerald-500 group-data-[state=checked]:[&>div]:!border-emerald-500 group-data-[state=checked]:[&>div]:!text-white"
                          />
                          <div className="flex-1">
                            <Label
                              htmlFor={`cookie-${cat.id}`}
                              className="text-sm font-semibold text-white cursor-pointer"
                            >
                              {cat.title}
                              {cat.required && (
                                <span className="ml-1.5 text-white/60 font-normal">(always on)</span>
                              )}
                            </Label>
                            <p className="mt-1 text-sm text-white/75 leading-relaxed">
                              {cat.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={acceptSelected}
                      className="rounded-md border border-white/80 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
                    >
                      Accept selected
                    </button>
                    <button
                      type="button"
                      onClick={acceptAll}
                      className="rounded-md border border-white bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50"
                    >
                      Accept all
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}
