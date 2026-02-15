import { Metadata } from "next"
import TermsConditionsContent from "@modules/pages/components/terms-conditions-content"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "General conditions of sale for BijouxLune.",
}

export default function TermsPage() {
  return <TermsConditionsContent />
}
