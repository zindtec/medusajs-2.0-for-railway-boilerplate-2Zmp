"use client"

import { motion } from "framer-motion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

export default function BrandStory() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/5] relative overflow-hidden"
          >
            <Image
              src="/assets/editorial-diamonds.jpg"
              alt="BijouxLune craftsmanship"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-4">
              L&apos;Esprit BijouxLune
            </p>
            <h2 className="text-2xl lg:text-4xl font-light tracking-[0.05em] mb-6 leading-snug">
              More Than Jewelry,{" "}
              <span className="italic font-medium">A French Love Affair</span>
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed mb-8">
              <p>
                In the heart of France, where centuries of artistry meet modern elegance,
                BijouxLune was born from a singular vision: to create jewelry that transcends
                trends and touches souls.
              </p>
              <p>
                Each piece in our collection begins as a whisper of inspiration — drawn
                from the gentle curves of Art Nouveau, the sparkle of morning dew on
                Provence lavender, or the timeless romance of Parisian boulevards.
              </p>
              <p>
                Our master artisans pour passion into every detail, transforming 925
                sterling silver into wearable poetry.
              </p>
            </div>
            <LocalizedClientLink
              href="/stories"
              className="inline-flex items-center justify-center h-10 px-10 border border-border bg-transparent hover:bg-accent hover:text-accent-foreground hover:border-accent text-xs font-medium tracking-[0.15em] uppercase transition-colors"
            >
              Discover Our Story
            </LocalizedClientLink>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
