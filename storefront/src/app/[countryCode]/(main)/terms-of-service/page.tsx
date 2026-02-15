import { Metadata } from "next"
import TermsOfServiceContent from "@modules/pages/components/terms-of-service-content"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Website usage terms for bijouxlune.com.",
}

export default function TermsOfServicePage() {
  return <TermsOfServiceContent />
}
