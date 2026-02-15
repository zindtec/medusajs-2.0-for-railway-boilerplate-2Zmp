"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { useParams } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import Thumbnail from "@modules/products/components/thumbnail"
import { addToCart } from "@lib/data/cart"
import PlaceholderImage from "@modules/common/icons/placeholder-image"

type ProductWithPrice = HttpTypes.StoreProduct & { formattedPrice?: string | null }

const PlusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="0.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-plus h-8 w-8"
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
)

const HeartIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="44"
    height="44"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="0.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
  </svg>
)

function ProductCard({
  product,
  index,
}: {
  product: ProductWithPrice
  index: number
}) {
  const [isLiked, setIsLiked] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const params = useParams()
  const countryCode = params?.countryCode as string

  const firstImage = product.thumbnail || product.images?.[0]?.url
  const secondImage = product.images?.[1]?.url
  const hasSecondImage = Boolean(secondImage)
  const defaultVariantId = product.variants?.[0]?.id

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!defaultVariantId || !countryCode || isAdding) return
    setIsAdding(true)
    try {
      await addToCart({
        variantId: defaultVariantId,
        quantity: 1,
        countryCode,
      })
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative aspect-[3/4] bg-alabaster-grey-2 overflow-hidden mb-4 rounded-none">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            setIsLiked(!isLiked)
          }}
          className="absolute top-0 right-0 z-10 p-2 hover:scale-110 transition-transform bg-background/80 rounded-none flex items-start justify-end"
          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon
            className={`h-5 w-5 transition-colors ${
              isLiked ? "text-accent fill-accent" : "text-foreground"
            }`}
          />
        </button>
        <LocalizedClientLink href={`/products/${product.handle}`} className="block w-full h-full">
          {hasSecondImage ? (
            <div className="relative w-full h-full">
              <div className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-105">
                {firstImage ? (
                  <Image
                    src={firstImage}
                    alt=""
                    className="absolute inset-0 object-cover object-center !rounded-none"
                    draggable={false}
                    quality={50}
                    sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
                    fill
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <PlaceholderImage size={24} />
                  </div>
                )}
              </div>
              <div
                className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-[opacity] duration-0"
                aria-hidden
              >
                <Image
                  src={secondImage}
                  alt=""
                  className="absolute inset-0 object-cover object-center !rounded-none"
                  draggable={false}
                  quality={50}
                  sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
                  fill
                />
              </div>
            </div>
          ) : (
            <Thumbnail
              thumbnail={product.thumbnail}
              images={product.images}
              size="full"
              isFeatured
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 !rounded-none"
            />
          )}
        </LocalizedClientLink>
        {defaultVariantId && (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isAdding}
            className="absolute bottom-0 right-0 z-10 p-2 bg-background/90 hover:bg-primary hover:text-primary-foreground transition-colors rounded-none disabled:opacity-60"
            aria-label="Add to bag"
          >
            <PlusIcon />
          </button>
        )}
      </div>
      <div className="text-center">
        <LocalizedClientLink href={`/products/${product.handle}`}>
          <h3 className="text-sm tracking-[0.05em] mb-1 group-hover:text-muted-foreground transition-colors">
            {product.title}
          </h3>
        </LocalizedClientLink>
        {product.formattedPrice && (
          <p className="text-sm font-medium">{product.formattedPrice}</p>
        )}
      </div>
    </motion.div>
  )
}

export default function ProductGridLovable({
  title,
  products,
  showAll = false,
}: {
  title: string
  products: (HttpTypes.StoreProduct & { formattedPrice?: string | null })[]
  showAll?: boolean
}) {
  const displayProducts = showAll ? products.slice(0, 8) : products.slice(0, 4)

  if (displayProducts.length === 0) return null

  return (
    <section id="new-in" className="pt-10 pb-16 lg:pt-10 lg:pb-24">
      <div className="container mx-auto px-[11px]">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl tracking-[0.1em] uppercase font-medium mb-4">
            {title}
          </h2>
          <div className="w-16 h-px bg-foreground mx-auto" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-2.5 gap-y-[25px]">
          {displayProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {!showAll && products.length > 4 && (
          <div className="text-center mt-12">
            <LocalizedClientLink
              href="/store"
              className="inline-flex items-center justify-center h-10 px-12 border border-border bg-transparent hover:bg-primary hover:text-primary-foreground text-xs font-medium tracking-[0.1em] uppercase transition-colors"
            >
              Discover
            </LocalizedClientLink>
          </div>
        )}
      </div>
    </section>
  )
}
