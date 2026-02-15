"use client"

import { motion } from "framer-motion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

const categories = [
  { name: "Rings", image: "/assets/category-rings.jpg", href: "/categories/rings" },
  { name: "Bracelets", image: "/assets/category-bracelets.jpg", href: "/categories/bracelets" },
  { name: "Earrings", image: "/assets/category-earrings.jpg", href: "/categories/earrings" },
  { name: "Necklaces", image: "/assets/category-necklaces.jpg", href: "/categories/necklaces" },
  { name: "Chains", image: "/assets/category-chains.jpg", href: "/categories/chains" },
  { name: "Men", image: "/assets/category-men.jpg", href: "/categories/men" },
]

export default function CategoryGrid() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-[11px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-3">
            Discover Our World
          </p>
          <h2 className="text-2xl lg:text-3xl tracking-[0.1em] uppercase font-medium">
            Collections
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-[15px]">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <LocalizedClientLink
                href={category.href}
                className="group relative aspect-[3/4] overflow-hidden block"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-lg lg:text-xl text-white tracking-[0.15em] uppercase font-medium text-center">
                    {category.name}
                  </h3>
                  <div className="w-10 h-px bg-white mx-auto mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </div>
              </LocalizedClientLink>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
