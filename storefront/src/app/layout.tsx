import { Montserrat } from "next/font/google"
import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import AnnouncementBar from "@modules/layout/components/announcement-bar"
import CookieConsent from "@modules/layout/components/cookie-consent"
import "styles/globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light" className={montserrat.variable}>
      <body className="font-sans">
        <AnnouncementBar />
        <main className="relative">{props.children}</main>
        <CookieConsent />
      </body>
    </html>
  )
}
