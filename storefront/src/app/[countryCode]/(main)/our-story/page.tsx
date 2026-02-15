import { Metadata } from "next"
import OurStoryContent from "@modules/pages/components/our-story-content"

export const metadata: Metadata = {
  title: "Our Story",
  description: "The journey of BijouxLune — lunar-inspired elegance and craftsmanship.",
}

export default function OurStoryPage() {
  return <OurStoryContent />
}
