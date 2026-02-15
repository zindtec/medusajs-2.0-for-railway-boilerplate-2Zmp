import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import ChevronDown from "@modules/common/icons/chevron-down"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CookiePreferencesTrigger from "@modules/layout/components/cookie-consent/cookie-preferences-trigger"
import FooterSwitchers from "@modules/layout/components/footer-switchers"

/* Footer content (APM-style): About Us, Services, Newsletter */
const DESKTOP_FOOTER_ABOUT = [
  { label: "About the Brand", href: "/about" },
  { label: "Sustainability & Ethics", href: "/sustainability" },
  { label: "Store Locator", href: "/stores" },
  { label: "Careers", href: "/careers" },
  { label: "Press", href: "/press" },
  { label: "BijouxLune News", href: "/news" },
]

const DESKTOP_FOOTER_SERVICES = [
  { label: "FAQ", href: "/faq" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Guides", href: "/guides" },
  { label: "Track My Order", href: "/account/orders" },
  { label: "Exchange & Return", href: "/shipping-returns" },
  { label: "After Sales Service", href: "/contact" },
  { label: "Contact Us", href: "/contact" },
]

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function SocialIcons({ className = "h-5 w-5", variant = "dark" }: { className?: string; variant?: "dark" | "light" }) {
  const colorClass = variant === "light" ? "text-[#333]" : "text-white"
  return (
    <div className={`flex gap-4 ${colorClass}`}>
      <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity" aria-label="Facebook">
        <FacebookIcon className={className} />
      </a>
      <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity" aria-label="Instagram">
        <InstagramIcon className={className} />
      </a>
    </div>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
    </svg>
  )
}

/* Trustpilot star (filled, green) */
function TrustpilotStar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}

export default async function Footer() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().catch(() => null),
    listLocales(),
    getLocale(),
  ])

  const borderClr = "#E5E5E5"

  return (
    <footer className="w-full bg-background text-foreground pt-5">
      {/* ========== Default footer: same background as site body (all screens) ========== */}
      <div className="w-full bg-background text-foreground border-0">
        {/* 2. Main footer — responsive: 1 col mobile, 2 tablet, 4 desktop */}
        <div className="max-w-[1440px] mx-auto pl-[25px] pr-[20px] pt-[25px] pb-[10px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[30px] gap-y-5">
            {/* Column 1: BIJOUXLUNE + description + social + Trustpilot */}
            <div>
              <h3 className="text-[13px] font-bold tracking-[0.15em] uppercase text-[#333] mb-4">
                BijouxLune
              </h3>
              <p className="text-[13px] leading-relaxed text-[#333] mb-5 max-w-sm">
                BijouxLune is a contemporary fashion jewellery brand that brings elegance and quality to everyday style. Discover our curated collections of rings, bracelets, earrings and necklaces.
              </p>
              <div className="mb-5">
                <SocialIcons className="h-5 w-5" variant="light" />
              </div>
              <div className="flex items-center gap-2 text-[13px] text-[#333]">
                <span>Great</span>
                <span className="font-medium">4.2</span>
                <span>out of 5</span>
                <TrustpilotStar className="h-4 w-4 text-[#00b67a]" />
                <span className="text-[#333]">Trustpilot</span>
              </div>
            </div>

            {/* Column 2: About Us — accordion on mobile/small, static on lg+ */}
            <div>
              <div className="lg:hidden">
                <details
                  className="group border-b py-3"
                  style={{ borderColor: borderClr }}
                >
                  <summary className="list-none flex items-center justify-between cursor-pointer text-[13px] font-semibold tracking-[0.15em] uppercase text-[#333] py-1 [&::-webkit-details-marker]:hidden">
                    About Us
                    <span
                      className="inline-flex shrink-0 ml-2 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden
                    >
                      <ChevronDown size="16" className="h-4 w-4 text-[#333]" />
                    </span>
                  </summary>
                  <ul className="space-y-2.5 pt-2 pb-2">
                    {DESKTOP_FOOTER_ABOUT.map((link) => (
                      <li key={link.label}>
                        <LocalizedClientLink
                          href={link.href}
                          className="text-[13px] text-[#333] hover:underline"
                        >
                          {link.label}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
              <div className="hidden lg:block">
                <h3 className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#333] mb-4">
                  About Us
                </h3>
                <ul className="space-y-2.5">
                  {DESKTOP_FOOTER_ABOUT.map((link) => (
                    <li key={link.label}>
                      <LocalizedClientLink
                        href={link.href}
                        className="text-[13px] text-[#333] hover:underline"
                      >
                        {link.label}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 3: Services — accordion on mobile/small, static on lg+ */}
            <div>
              <div className="lg:hidden">
                <details
                  className="group border-b py-3"
                  style={{ borderColor: borderClr }}
                >
                  <summary className="list-none flex items-center justify-between cursor-pointer text-[13px] font-semibold tracking-[0.15em] uppercase text-[#333] py-1 [&::-webkit-details-marker]:hidden">
                    Services
                    <span
                      className="inline-flex shrink-0 ml-2 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden
                    >
                      <ChevronDown size="16" className="h-4 w-4 text-[#333]" />
                    </span>
                  </summary>
                  <ul className="space-y-2.5 pt-2 pb-2">
                    {DESKTOP_FOOTER_SERVICES.map((link) => (
                      <li key={link.label}>
                        <LocalizedClientLink
                          href={link.href}
                          className="text-[13px] text-[#333] hover:underline"
                        >
                          {link.label}
                        </LocalizedClientLink>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
              <div className="hidden lg:block">
                <h3 className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#333] mb-4">
                  Services
                </h3>
                <ul className="space-y-2.5">
                  {DESKTOP_FOOTER_SERVICES.map((link) => (
                    <li key={link.label}>
                      <LocalizedClientLink
                        href={link.href}
                        className="text-[13px] text-[#333] hover:underline"
                      >
                        {link.label}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h3 className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#333] mb-4">
                Newsletter
              </h3>
              <p className="text-[13px] leading-relaxed text-[#333] mb-4 max-w-sm">
                Subscribe to our Newsletter for early access to our newest collections, styling tips, and exclusive offers.
              </p>
              <form className="flex flex-col gap-2" action="#" method="post">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full h-11 px-3 rounded-none border text-[13px] text-[#333] placeholder:text-[#999] focus:outline-none focus:ring-1 focus:ring-[#333]"
                  style={{ borderColor: borderClr, background: "#fff" }}
                />
                <button
                  type="submit"
                  className="w-full h-11 px-4 rounded-none text-[11px] font-semibold tracking-[0.15em] uppercase text-white hover:opacity-90 transition-opacity"
                  style={{ background: "#333" }}
                >
                  Sign me up
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* 3. Bottom bar — copyright + legal links | Language + LIVE CHAT */}
        <div
          style={{ borderTop: `1px solid ${borderClr}` }}
          className="max-w-[1440px] mx-auto px-6 py-4"
        >
          <div className="flex flex-col flex-wrap items-center justify-center gap-4 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-[#333] lg:justify-start">
              <span>© BijouxLune</span>
              <LocalizedClientLink href="/terms" className="hover:underline text-[#333]">
                Terms &amp; Conditions
              </LocalizedClientLink>
              <LocalizedClientLink href="/privacy" className="hover:underline text-[#333]">
                Privacy Policy
              </LocalizedClientLink>
              <CookiePreferencesTrigger className="hover:underline text-[#333] text-[12px] bg-transparent border-0 cursor-pointer p-0">
                Cookie preferences
              </CookiePreferencesTrigger>
              <LocalizedClientLink href="/terms" className="hover:underline text-[#333]">
                Terms of Service
              </LocalizedClientLink>
              <LocalizedClientLink href="/accessibility" className="hover:underline text-[#333]">
                Accessibility Statement
              </LocalizedClientLink>
            </div>
            <div className="flex items-center justify-center gap-4">
              {(locales?.length ?? 0) > 0 && (
                <FooterSwitchers
                  regions={regions}
                  locales={locales}
                  currentLocale={currentLocale}
                  variant="light"
                  compact
                />
              )}
              <a
                href="#live-chat"
                className="inline-flex items-center justify-center h-[28px] rounded-none hover:opacity-90 transition-opacity"
                aria-label="Live chat"
              >
                <img
                  src="/py1.svg"
                  alt="Live chat"
                  className="h-[28px] w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
