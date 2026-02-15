import { Metadata } from "next"
import FAQContent from "@modules/pages/components/faq-content"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about orders, shipping, returns, and more.",
}

export default function FAQPage() {
  return <FAQContent />
}
