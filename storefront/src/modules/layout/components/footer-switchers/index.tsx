"use client"

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react"
import { ChevronUpDown } from "@medusajs/icons"
import { useParams, usePathname, useRouter } from "next/navigation"
import { useTransition } from "react"
import ReactCountryFlag from "react-country-flag"
import { updateRegion } from "@lib/data/cart"
import { updateLocale } from "@lib/data/locale-actions"
import { HttpTypes } from "@medusajs/types"
import { Locale } from "@lib/data/locales"

type CountryOption = { country: string; region: string; label: string }

type FooterSwitchersProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
  /** When "light", use dark text and light dropdown (e.g. for light footer bar). */
  variant?: "dark" | "light"
  /** When true, only show language selector (e.g. for compact footer bar). */
  compact?: boolean
}

const lightClasses = {
  button: "text-[#333] hover:text-black focus-visible:ring-[#333]/30 data-[disabled]:opacity-50",
  icon: "text-[#666]",
  iconChevron: "text-[#666]",
  separator: "text-[#999]",
  currency: "text-[#333]",
  currencySymbol: "text-[#666]",
  options: "border-gray-200 bg-white text-[#333] shadow-lg",
  option: "text-[#333] hover:bg-gray-100 data-[focus]:bg-gray-100",
}

export default function FooterSwitchers({
  regions,
  locales,
  currentLocale,
  variant = "dark",
  compact = false,
}: FooterSwitchersProps) {
  const isLight = variant === "light"
  const btnCls = isLight
    ? lightClasses.button
    : "text-white/90 hover:text-white focus-visible:ring-white/30 data-[disabled]:opacity-50"
  const iconCls = isLight ? lightClasses.icon : "text-white/60"
  const chevronCls = isLight ? lightClasses.iconChevron : "text-white/50"
  const sepCls = isLight ? lightClasses.separator : "text-white/30"
  const currencyCls = isLight ? lightClasses.currency : "text-white/70"
  const currencySymCls = isLight ? lightClasses.currencySymbol : "text-white/50"
  const optionsCls = isLight ? lightClasses.options : "border-white/10 bg-black/95 text-white/90"
  const optionCls = isLight ? lightClasses.option : "hover:bg-white/10 hover:text-white data-[focus]:bg-white/10"
  const { countryCode } = useParams()
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const currentPath = pathname?.split(`/${countryCode}`)[1] ?? "/"

  const countryOptions: CountryOption[] = (regions ?? [])
    .flatMap((r) =>
      (r.countries ?? []).map((c) => ({
        country: c.iso_2,
        region: r.id,
        label: c.display_name ?? c.iso_2,
      }))
    )
    .sort((a, b) => (a.label ?? "").localeCompare(b.label ?? ""))

  const currentCountry = countryOptions.find((o) => o.country === countryCode)
  const currentRegion = regions?.find((r) => r.id === currentCountry?.region)
  const currencyCode = currentRegion?.currency_code ?? "eur"

  const handleCountryChange = (option: CountryOption) => {
    startTransition(() => {
      updateRegion(option.country, currentPath).then(() => {
        router.refresh()
      })
    })
  }

  const handleLocaleChange = (localeCode: string) => {
    startTransition(() => {
      updateLocale(localeCode).then(() => router.refresh())
    })
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2 text-small-regular">
      {!compact && (
        <>
          <Listbox
            value={currentCountry ?? null}
            onChange={handleCountryChange}
            disabled={isPending}
            as="div"
            className="relative"
          >
            <ListboxButton className={`inline-flex items-center gap-1.5 py-1.5 pr-1 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${btnCls}`}>
              <span className="flex items-center gap-1.5">
                <MapPinIcon className={`w-3.5 h-3.5 ${iconCls}`} />
                {currentCountry ? (
                  <>
                    {/* @ts-expect-error ReactCountryFlag countryCode */}
                    <ReactCountryFlag svg countryCode={currentCountry.country} style={{ width: 14, height: 14 }} />
                    <span className="truncate">{currentCountry.label}</span>
                  </>
                ) : (
                  "Location"
                )}
              </span>
              <ChevronUpDown className={`w-3.5 h-3.5 shrink-0 ${chevronCls}`} aria-hidden />
            </ListboxButton>
            <ListboxOptions className={`absolute right-0 bottom-full z-50 mb-1 max-h-60 min-w-[140px] overflow-auto rounded-lg border py-1.5 shadow-xl backdrop-blur-sm ${optionsCls}`}>
              {countryOptions.map((opt) => (
                <ListboxOption
                  key={`${opt.country}-${opt.region}`}
                  value={opt}
                  className={`flex cursor-pointer items-center gap-2 px-3 py-2 ${optionCls}`}
                >
                  {/* @ts-expect-error ReactCountryFlag countryCode */}
                  <ReactCountryFlag svg countryCode={opt.country} style={{ width: 16, height: 16 }} />
                  {opt.label}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </Listbox>

          <span className={`select-none ${sepCls}`} aria-hidden>·</span>

          <div className={`inline-flex items-center gap-1.5 py-1.5 ${currencyCls}`}>
            <span className={currencySymCls}>{currencyCode === "eur" ? "€" : currencyCode}</span>
            <span>{currencyCode.toUpperCase()}</span>
          </div>
        </>
      )}

      {locales && locales.length > 0 && (
        <>
          {!compact && <span className={`select-none ${sepCls}`} aria-hidden>·</span>}
          <Listbox
            value={locales.find((l) => l.code === currentLocale) ?? null}
            onChange={(loc) => loc && handleLocaleChange(loc.code)}
            disabled={isPending}
            as="div"
            className="relative"
          >
            <ListboxButton className={`inline-flex items-center gap-1.5 py-1.5 pr-1 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-black ${btnCls}`}>
              {!compact && <GlobeIcon className={`w-3.5 h-3.5 ${iconCls}`} />}
              <span className="truncate">
                {currentLocale
                  ? locales.find((l) => l.code === currentLocale)?.name ?? "English"
                  : "English"}
              </span>
              <ChevronUpDown className={`w-3.5 h-3.5 shrink-0 ${chevronCls}`} aria-hidden />
            </ListboxButton>
            <ListboxOptions className={`absolute right-0 bottom-full z-50 mb-1 max-h-60 min-w-[120px] overflow-auto rounded-lg border py-1.5 shadow-xl backdrop-blur-sm ${optionsCls}`}>
              {locales.map((loc) => (
                <ListboxOption
                  key={loc.code}
                  value={loc}
                  className={`cursor-pointer px-3 py-2 ${optionCls}`}
                >
                  {loc.name}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </Listbox>
        </>
      )}
    </div>
  )
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  )
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  )
}
