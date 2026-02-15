import { Metadata } from "next"
import AboutContent from "@modules/pages/components/about-content"

export const metadata: Metadata = {
  title: "About BijouxLune",
  description: "Who we are — premium European jewelry house specialising in Sterling Silver 925 and genuine gemstones.",
}

export default function AboutPage() {
  return <AboutContent />
}
