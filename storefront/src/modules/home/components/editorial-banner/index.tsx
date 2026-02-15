"use client"

import { motion } from "framer-motion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

type EditorialBannerProps = {
  title: string
  subtitle?: string
  image: string
  buttonText?: string
  align?: "left" | "center" | "right"
  overlay?: "dark" | "light" | "gradient"
}

export default function EditorialBanner({
  title,
  subtitle,
  image,
  buttonText = "Discover",
  align = "center",
  overlay = "dark",
}: EditorialBannerProps) {
  const alignmentClasses = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  }
  const overlayClasses = {
    dark: "bg-ink-black/40",
    light: "bg-parchment/40",
    gradient: "bg-gradient-to-t from-ink-black/60 via-ink-black/20 to-transparent",
  }

  return (
    <section className="relative h-[70vh] lg:h-screen overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className={`absolute inset-0 ${overlayClasses[overlay]}`} />

      <div
        className={`absolute inset-0 flex flex-col justify-center ${alignmentClasses[align]} p-8 lg:p-16`}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-lg"
        >
          {subtitle && (
            <p className="text-xs tracking-[0.2em] uppercase text-white/80 mb-4">
              {subtitle}
            </p>
          )}
          <h2 className="text-3xl lg:text-5xl text-white tracking-[0.1em] uppercase font-medium mb-6">
            {title}
          </h2>
          <LocalizedClientLink
            href="/store"
            className="inline-flex items-center justify-center h-10 px-8 border border-white text-white hover:bg-white hover:text-ink-black text-xs font-medium tracking-[0.1em] uppercase transition-colors"
          >
            {buttonText}
          </LocalizedClientLink>
        </motion.div>
      </div>
    </section>
  )
}
