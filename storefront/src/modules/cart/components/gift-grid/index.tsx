"use client"

import { useState } from "react"
import Image from "next/image"

const giftProducts = [
  {
    title: "Gift Wrapping",
    price: "€5.00",
    image: "/assets/gift-wrapping.png",
    imageAlt: "Gift box with silver-grey satin ribbon bow",
  },
  {
    title: "Jewelry Box",
    price: "€15.00",
    image: "/assets/jewelry-box.png",
    imageAlt: "Jewelry box with bracelet and GHALLTAK logo",
  },
  {
    title: "Gift Card",
    price: "From €25.00",
    image: "/assets/gift-card.png",
    imageAlt: "Gift card with satin bow and diamond embellishment",
  },
]

function GiftGridImage({
  src,
  alt,
}: {
  src: string
  alt: string
}) {
  const [error, setError] = useState(false)
  if (error) {
    return (
      <div
        className="absolute inset-0 bg-secondary flex items-center justify-center"
        aria-hidden
      />
    )
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover"
      sizes="(max-width: 640px) 100vw, 33vw"
      unoptimized
      onError={() => setError(true)}
    />
  )
}

const GiftGrid = () => {
  return (
    <div className="mt-4 bg-card p-5 lg:p-6">
      <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-foreground mb-4">
        Complete your gift
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
        {giftProducts.map((product) => (
          <div key={product.title} className="flex flex-col">
            <div className="relative aspect-square w-full overflow-hidden bg-secondary mb-3">
              <GiftGridImage src={product.image} alt={product.imageAlt} />
            </div>
            <h3 className="text-xs font-semibold tracking-[0.1em] uppercase text-foreground">
              {product.title}
            </h3>
            <p className="text-xs text-foreground mt-1">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GiftGrid
