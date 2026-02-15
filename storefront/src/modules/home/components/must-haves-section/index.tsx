"use client"

import { motion } from "framer-motion"
import { Heart } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

const mustHaves = [
  { id: 1, name: "Marine Chain Ring", price: "£85", image: "/assets/product-ring-1.jpg", href: "/store" },
  { id: 2, name: "Tennis Bracelet", price: "£150", image: "/assets/product-bracelet-1.jpg", href: "/store" },
]

export default function MustHavesSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="relative h-48 lg:h-64 mb-12 overflow-hidden">
        <Image
          src="/assets/texture-ice.jpg"
          alt="Crystal texture"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl lg:text-4xl tracking-[0.15em] uppercase font-semibold text-ink-black mb-2"
          >
            Must Haves
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <LocalizedClientLink
              href="/store"
              className="text-sm tracking-[0.15em] uppercase text-ink-black underline underline-offset-4"
            >
              Discover
            </LocalizedClientLink>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[15px]">
          {mustHaves.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-square bg-alabaster-grey-2 overflow-hidden mb-4">
                <span className="absolute top-4 left-4 bg-background text-foreground text-[10px] tracking-[0.1em] uppercase px-3 py-1.5 font-medium z-10">
                  Must Have
                </span>
                <button
                  type="button"
                  className="absolute top-4 right-4 z-10 p-2 hover:scale-110 transition-transform"
                  aria-label="Add to wishlist"
                >
                  <Heart className="h-5 w-5 text-foreground" />
                </button>
                <LocalizedClientLink href={product.href} className="block w-full h-full">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </LocalizedClientLink>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <LocalizedClientLink href={product.href}>
                    <h3 className="text-sm tracking-[0.05em] mb-1 hover:text-muted-foreground transition-colors">
                      {product.name}
                    </h3>
                  </LocalizedClientLink>
                  <p className="text-sm font-medium">{product.price}</p>
                </div>
                <LocalizedClientLink
                  href={product.href}
                  className="inline-flex items-center justify-center h-9 px-4 bg-primary text-primary-foreground text-xs font-medium tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
                >
                  Add to Bag
                </LocalizedClientLink>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
