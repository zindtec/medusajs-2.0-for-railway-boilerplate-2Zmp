import { Suspense } from "react"

import { retrieveCustomer } from "@lib/data/customer"
import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

const navLinksLeft = [
  { label: "RINGS", href: "/categories/rings" },
  { label: "BRACELETS", href: "/categories/bracelets" },
  { label: "EARRINGS", href: "/categories/earrings" },
]
const navLinksRight = [
  { label: "NECKLACES", href: "/categories/necklaces" },
  { label: "CHAINS", href: "/categories/chains" },
  { label: "MEN", href: "/categories/men" },
]

export default async function Nav() {
  const [regions, locales, currentLocale, customer] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
    retrieveCustomer(),
  ])

  const allNavLinks = [...navLinksLeft, ...navLinksRight]

  return (
    <div className="container mx-auto pl-[7px] pr-0 w-full">
      <div className="flex items-center justify-between h-full">
        {/* Left: Burger menu (all screen sizes) */}
        <div className="flex items-center flex-1 justify-start pl-[10px]">
          <SideMenu
            regions={regions}
            locales={locales}
            currentLocale={currentLocale}
            navLinks={allNavLinks}
          />
        </div>

        {/* Center: Logo */}
        <LocalizedClientLink
          href="/"
          className="text-center shrink-0 text-current hover:opacity-90 absolute left-1/2 -translate-x-1/2"
          data-testid="nav-store-link"
          aria-label="Home"
        >
          <h1 className="text-xl lg:text-2xl font-semibold tracking-[0.15em] uppercase -ml-[75px] lg:ml-0">
            BijouxLune
          </h1>
        </LocalizedClientLink>

        {/* Right: Icons (all screen sizes) */}
        <div className="flex items-center justify-end gap-[3px] flex-1 pr-[7px]">
          <LocalizedClientLink
            href="/account"
            className="p-[5px] hover:opacity-70 transition-opacity text-current w-[35px] h-[35px] flex flex-col justify-center items-center"
            aria-label="Wishlist"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-[23px] h-[23px]">
              <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
            </svg>
          </LocalizedClientLink>
          <Suspense
            fallback={
              <span className="flex items-center justify-center w-9 h-9">
                <span className="w-5 h-5 rounded border border-current opacity-50" />
              </span>
            }
          >
            <CartButton iconOnly />
          </Suspense>
          <LocalizedClientLink
            href="/account"
            className={`p-[5px] hover:opacity-70 transition-opacity w-[35px] h-[35px] flex items-center justify-center ${customer ? "text-green-500" : "text-current"}`}
            aria-label="Account"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-[27px] h-[22px]">
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}
