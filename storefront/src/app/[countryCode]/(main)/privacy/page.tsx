import { Metadata } from "next"
import PrivacyPolicyContent from "@modules/pages/components/privacy-policy-content"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Data protection and your rights under GDPR.",
}

export default function PrivacyPage() {
  return <PrivacyPolicyContent />
}
