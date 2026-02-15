"use client"

import { motion } from "framer-motion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative -mt-[85px] pt-[85px] z-0 h-[750px] max-h-[750px] sm:h-[850px] sm:max-h-[850px] sm:min-h-[600px] flex items-end sm:items-center lg:items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/hero-moonlight.jpg"
          alt="BijouxLune moonlight collection"
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative container px-4 text-white pt-20 pb-[30px] mr-auto md:mx-auto lg:mr-auto text-left md:text-center lg:text-left">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[11px] tracking-[0.3em] uppercase mb-2.5 text-white/80 text-center"
        >
          Sterling Silver 925 · Handcrafted in France
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.05em] mb-4 text-center"
        >
          Moonlit
          <br />
          <span className="font-semibold italic">Elegance</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-sm lg:text-base text-white/70 mb-[25px] max-w-md mx-auto leading-relaxed text-center"
        >
          Discover jewelry that captures the magic of moonlight —
          each piece a luminous expression of timeless beauty.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <LocalizedClientLink
            href="/store"
            className="inline-flex items-center justify-center h-11 px-10 rounded-[2px] backdrop-blur-xl bg-white/20 border border-white/30 text-white hover:bg-white/30 text-xs font-medium tracking-[0.15em] uppercase transition-colors shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          >
            SHOP NOW
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/stories"
            className="inline-flex items-center justify-center h-11 px-10 border border-white text-white hover:bg-white hover:text-foreground text-xs font-medium tracking-[0.15em] uppercase transition-colors"
          >
            Our Story
          </LocalizedClientLink>
        </motion.div>
      </div>
    </section>
  )
}
