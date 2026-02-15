import { Metadata } from "next"
import AccessibilityContent from "@modules/pages/components/accessibility-content"

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Our commitment to digital accessibility and inclusivity.",
}

export default function AccessibilityPage() {
  return <AccessibilityContent />
}
