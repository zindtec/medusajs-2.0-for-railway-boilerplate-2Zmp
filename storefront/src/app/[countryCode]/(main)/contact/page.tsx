import { Metadata } from "next"
import ContactContent from "@modules/pages/components/contact-content"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with BijouxLune customer service.",
}

export default function ContactPage() {
  return <ContactContent />
}
