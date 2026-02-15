"use client"

import { motion } from "framer-motion"
import Image from "next/image"

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
    </svg>
  )
}

const images = [
  "/assets/insta-1.jpg",
  "/assets/insta-2.jpg",
  "/assets/insta-3.jpg",
  "/assets/insta-4.jpg",
  "/assets/insta-5.jpg",
  "/assets/insta-6.jpg",
]

export default function InstagramFeed() {
  return (
    <section className="pt-[40px] lg:pt-20 pb-[10px] lg:pb-[10px] border-0">
      <div className="container mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-xl lg:text-2xl tracking-[0.15em] uppercase font-medium mb-2">
            Trends on Image Feed
          </h2>
          <p className="text-sm text-muted-foreground">
            Follow us <span className="font-medium text-foreground">@bijouxlune</span>
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-3 lg:grid-cols-6 gap-1">
        {images.map((img, index) => (
          <motion.a
            key={index}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="group relative aspect-square overflow-hidden"
          >
            <Image
              src={img}
              alt={`BijouxLune Instagram ${index + 1}`}
              width={400}
              height={400}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300 flex items-center justify-center">
              <InstagramIcon className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
