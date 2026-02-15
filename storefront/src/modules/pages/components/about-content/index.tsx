"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"
import { Shield, Award, Gem, Heart } from "lucide-react"

const values = [
  { icon: Gem, title: "Authentic Materials", desc: "Every piece is crafted from certified Sterling Silver 925 and genuine gemstones, sourced responsibly." },
  { icon: Shield, title: "Quality Assurance", desc: "Rigorous quality control at every stage of production ensures lasting beauty and durability." },
  { icon: Award, title: "Expert Craftsmanship", desc: "Our artisans combine traditional techniques with contemporary design for timeless elegance." },
  { icon: Heart, title: "Customer First", desc: "From selection to after-sale service, your satisfaction is at the heart of everything we do." },
]

export default function AboutContent() {
  return (
    <PageContentLayout title="About BijouxLune" subtitle="Who We Are">
      <section className="space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-muted-foreground leading-[1.9] tracking-wide">
            BijouxLune is a premium European jewelry house specialising in certified Sterling Silver 925 and genuine gemstone collections.
            Based in France, we serve discerning clients across Europe who appreciate fine craftsmanship,
            authenticity, and timeless elegance.
          </p>
          <p className="text-sm text-muted-foreground leading-[1.9] tracking-wide mt-4">
            Our mission is to make luxury jewelry accessible without compromising on quality, ethics, or design.
            Every piece in our collection tells a story — of moonlit inspiration, of meticulous artistry,
            and of the person who wears it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((v) => (
            <div key={v.title} className="border border-border bg-card p-8 text-center">
              <v.icon className="h-7 w-7 mx-auto mb-4 text-muted-foreground stroke-[1.2]" />
              <h3 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-3">{v.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-12 text-center max-w-2xl mx-auto">
          <h2 className="text-sm tracking-[0.15em] uppercase font-semibold text-foreground mb-6">Our Commitments</h2>
          <div className="space-y-4 text-xs text-muted-foreground leading-[1.9]">
            <p>
              <strong className="text-foreground">Transparency:</strong> We provide full traceability and certification for all our materials.
              Our Sterling Silver 925 is hallmarked and verified, and all gemstones come with authenticity documentation.
            </p>
            <p>
              <strong className="text-foreground">Sustainability:</strong> We are committed to responsible sourcing and minimising our environmental footprint.
              Our packaging is crafted from recyclable and FSC-certified materials.
            </p>
            <p>
              <strong className="text-foreground">European Excellence:</strong> Proudly designed in France and delivered across Europe,
              BijouxLune upholds the highest standards of European craftsmanship and regulatory compliance.
            </p>
          </div>
        </div>

        <div className="bg-card border border-border p-8 text-center">
          <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-4">Company Information</h2>
          <div className="text-xs text-muted-foreground leading-[1.9] space-y-1">
            <p>BijouxLune SAS</p>
            <p>Registered Address: [Adresse du siège social], France</p>
            <p>SIRET: [Numéro SIRET]</p>
            <p>TVA Intracommunautaire: [Numéro TVA]</p>
            <p>RCS: [Ville] B [Numéro RCS]</p>
            <p>Capital social: [Montant] €</p>
            <p>Directeur de la publication: [Nom du directeur]</p>
            <p>Hébergeur: Lovable Technologies</p>
          </div>
        </div>
      </section>
    </PageContentLayout>
  )
}
