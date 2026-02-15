import { Metadata } from "next"

import Hero from "@modules/home/components/hero"
import CategoryGrid from "@modules/home/components/category-grid"
import ProductGridLovable from "@modules/home/components/product-grid-lovable"
import EditorialBanner from "@modules/home/components/editorial-banner"
import MustHavesSection from "@modules/home/components/must-haves-section"
import BrandStory from "@modules/home/components/brand-story"
import FeaturesBar from "@modules/home/components/features-bar"
import InstagramFeed from "@modules/home/components/instagram-feed"
import { listCollections } from "@lib/data/collections"
import { getRegion, listRegions } from "@lib/data/regions"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

export const metadata: Metadata = {
  title: "BijouxLune — Luxury Sterling Silver 925 Jewelry",
  description:
    "Luxury sterling silver 925 jewelry handcrafted in France. Moonlit elegance for every moment. Discover rings, bracelets, earrings, necklaces & more.",
}

async function getRegionForPage(countryCode: string) {
  let region = await getRegion(countryCode)
  if (region) return region
  const regions = await listRegions()
  if (!regions?.length) return null
  const first = regions[0]
  if (first?.countries?.length) return first
  return first ?? null
}

async function getProductsWithPrices(
  region: HttpTypes.StoreRegion,
  limit: number,
  collectionId?: string
) {
  const { response } = await listProducts({
    regionId: region.id,
    queryParams: {
      limit,
      ...(collectionId ? { collection_id: [collectionId] } : {}),
      fields: "*variants.calculated_price,+variants.metadata,+metadata",
    },
  }).catch(() => ({ response: { products: [], count: 0 } }))

  const seen = new Set<string>()
  const products = (response?.products ?? []).filter((p) => {
    if (!p.id || seen.has(p.id)) return false
    seen.add(p.id)
    return true
  }).map((p) => {
      const { cheapestPrice } = getProductPrice({ product: p })
      return {
        ...p,
        formattedPrice: cheapestPrice?.calculated_price ?? null,
      }
    })
  return products
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  const region = await getRegionForPage(countryCode)
  const { collections } = await listCollections({
    fields: "id, handle, title",
  }).catch(() => ({ collections: [] }))

  let newInProducts: (HttpTypes.StoreProduct & { formattedPrice?: string | null })[] = []
  let bestSellersProducts: (HttpTypes.StoreProduct & { formattedPrice?: string | null })[] = []

  if (region) {
    const firstCollectionId = collections?.[0]?.id
    newInProducts = await getProductsWithPrices(region, 4, firstCollectionId ?? undefined)
    bestSellersProducts = await getProductsWithPrices(region, 8)
    if (bestSellersProducts.length <= 4 && newInProducts.length > 0) {
      const seen = new Set(newInProducts.map((p) => p.id))
      const extra = bestSellersProducts.filter((p) => p.id && !seen.has(p.id))
      bestSellersProducts = [...newInProducts, ...extra].slice(0, 8)
    }
  }

  return (
    <div className="min-h-screen relative z-0">
      <Hero />
      <CategoryGrid />

      {region && (newInProducts.length > 0 || bestSellersProducts.length > 0) ? (
        <>
          <ProductGridLovable title="New In" products={newInProducts} />
          <EditorialBanner
            title="Valentine's Selection"
            subtitle="Love & Elegance"
            image="/assets/editorial-valentines.jpg"
            buttonText="Discover"
            align="left"
            overlay="gradient"
          />
          <ProductGridLovable title="Best Sellers" products={bestSellersProducts} showAll />
        </>
      ) : (
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <p className="text-muted-foreground mb-6">
              {region
                ? "No collections yet. Add products and collections in your Bijoux Lune Admin."
                : "Loading your region… If this persists, ensure your Bijoux Lune backend is running and has at least one region."}
            </p>
            <LocalizedClientLink
              href="/store"
              className="inline-flex items-center justify-center h-10 px-8 bg-primary text-primary-foreground text-xs font-medium tracking-[0.1em] uppercase hover:opacity-90"
            >
              Browse store
            </LocalizedClientLink>
          </div>
        </section>
      )}

      <MustHavesSection />
      <BrandStory />
      <FeaturesBar />
      <InstagramFeed />
    </div>
  )
}
