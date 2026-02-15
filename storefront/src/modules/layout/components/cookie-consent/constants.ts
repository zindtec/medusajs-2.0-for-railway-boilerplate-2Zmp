/**
 * GDPR cookie consent – storage key and default preferences.
 * Consent is stored in localStorage (client-side only).
 */
export const COOKIE_CONSENT_STORAGE_KEY = "cookie_consent_gdpr"

export type CookieCategory = "necessary" | "functional" | "analytics" | "advertising"

export interface CookieConsentState {
  necessary: boolean
  functional: boolean
  analytics: boolean
  advertising: boolean
  /** When the user gave consent (ISO string or timestamp) for record-keeping */
  timestamp?: string
}

/** Default when no consent stored: all categories selected (accept all) */
export const DEFAULT_CONSENT: CookieConsentState = {
  necessary: true, // Always true; required for site operation (GDPR exempt)
  functional: true,
  analytics: true,
  advertising: true,
}

export const COOKIE_CATEGORIES: Array<{
  id: CookieCategory
  title: string
  description: string
  required?: boolean
}> = [
  {
    id: "necessary",
    title: "Strictly necessary cookies",
    description:
      "These cookies are essential for you to move around the website and use its features, such as accessing secure areas of the website. Without these cookies, the services you have requested, such as shopping carts or electronic billing, cannot be provided.",
    required: true,
  },
  {
    id: "analytics",
    title: "Analytics and statistics",
    description:
      "These cookies allow us to know the use, the volumes of frequentation and use, as well as the performance of our site. This data may be transferred to third-party providers (e.g. in countries that do not have an adequate level of data protection). We use measures to protect your data in line with applicable law.",
  },
  {
    id: "advertising",
    title: "Advertising cookies",
    description:
      "These are cookies used to send you information tailored to your interests on our site or on other sites during your browsing, or to offer you functionalities related to social networks.",
  },
  {
    id: "functional",
    title: "Functional cookies",
    description:
      "These cookies allow the website to remember choices you make (such as your username, language or region) and provide enhanced and more personal functionality. They can also be used to remember changes you make to text size, fonts, and other parts of web pages that you can customise.",
  },
]
