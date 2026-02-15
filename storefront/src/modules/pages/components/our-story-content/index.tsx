"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"
import { motion } from "framer-motion"
import { Moon, Sparkles, Globe, Leaf } from "lucide-react"

const timeline = [
  { year: "The Beginning", icon: Moon, text: "BijouxLune was born from a passion for lunar-inspired elegance and the belief that fine jewelry should be both accessible and extraordinary. Our founders envisioned a brand where every piece captures the ethereal beauty of moonlight on silver." },
  { year: "Craftsmanship", icon: Sparkles, text: "We partnered with master silversmiths who share our devotion to perfection. Each BijouxLune creation undergoes meticulous hand-finishing, ensuring that our certified Sterling Silver 925 pieces meet the highest standards of European craftsmanship." },
  { year: "Across Europe", icon: Globe, text: "From our atelier in France, BijouxLune now reaches discerning clients across Europe. We have built a trusted reputation for authenticity, quality, and exceptional customer service — delivering luxury directly to your door." },
  { year: "Tomorrow", icon: Leaf, text: "Our commitment extends beyond beauty. We invest in sustainable sourcing, eco-conscious packaging, and ethical practices. BijouxLune is not just a jewelry brand — it is a promise of enduring elegance with a conscience." },
]

export default function OurStoryContent() {
  return (
    <PageContentLayout title="Our Story" subtitle="The Journey of BijouxLune">
      <section className="space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-muted-foreground leading-[1.9] tracking-wide">
            Every jewel has a story. Ours began with the simple conviction that luxury should not be a compromise
            — it should be a promise. A promise of authenticity, of artistry, and of an experience that
            transcends the ordinary.
          </p>
        </div>

        <div className="space-y-0">
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative border-l-2 border-border pl-8 pb-12 last:pb-0 ml-4"
            >
              <div className="absolute -left-[17px] top-0 w-8 h-8 bg-background border-2 border-border flex items-center justify-center">
                <item.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <h3 className="text-xs tracking-[0.2em] uppercase font-semibold text-foreground mb-3">
                {item.year}
              </h3>
              <p className="text-xs text-muted-foreground leading-[1.9]">{item.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="border border-border bg-card p-8 lg:p-12 text-center">
          <h2 className="text-xs tracking-[0.2em] uppercase font-semibold text-foreground mb-6">Our Philosophy</h2>
          <p className="text-sm text-muted-foreground leading-[1.9] max-w-xl mx-auto italic">
            &quot;We believe jewelry is more than adornment — it is an expression of identity, a keeper of memories,
            and a bridge between craftsmanship and the soul. At BijouxLune, every piece is designed to be
            cherished for generations.&quot;
          </p>
        </div>
      </section>
    </PageContentLayout>
  )
}
