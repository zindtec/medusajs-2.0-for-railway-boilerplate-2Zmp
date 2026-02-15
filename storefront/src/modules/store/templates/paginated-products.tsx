import { listProductsWithSort } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { getProductPrice } from "@lib/util/get-product-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import StoreProductCard from "@modules/store/components/store-product-card"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const PRODUCT_LIMIT = 12

type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
  order?: string
}

export default async function PaginatedProducts({
  sortBy,
  page,
  collectionId,
  categoryId,
  productsIds,
  countryCode,
}: {
  sortBy?: SortOptions
  page: number
  collectionId?: string
  categoryId?: string
  productsIds?: string[]
  countryCode: string
}) {
  const queryParams: PaginatedProductsParams = {
    limit: 12,
  }

  if (collectionId) {
    queryParams["collection_id"] = [collectionId]
  }

  if (categoryId) {
    queryParams["category_id"] = [categoryId]
  }

  if (productsIds) {
    queryParams["id"] = productsIds
  }

  if (sortBy === "created_at") {
    queryParams["order"] = "created_at"
  }

  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  let {
    response: { products, count },
  } = await listProductsWithSort({
    page,
    queryParams,
    sortBy,
    countryCode,
  })

  const totalPages = Math.ceil(count / PRODUCT_LIMIT)
  const hasProducts = products.length > 0

  return (
    <>
      {hasProducts ? (
        <>
          <ul
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-2.5 gap-y-[25px] w-full"
            data-testid="products-list"
          >
            {products.map((p, index) => {
              const { cheapestPrice } = getProductPrice({ product: p })
              const formattedPrice = cheapestPrice?.calculated_price ?? null
              return (
                <li key={p.id}>
                  <StoreProductCard
                    product={p}
                    formattedPrice={formattedPrice}
                    index={index}
                  />
                </li>
              )
            })}
          </ul>
          {totalPages > 1 && (
            <Pagination
              data-testid="product-pagination"
              page={page}
              totalPages={totalPages}
            />
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-ui-fg-muted mb-4">
            No products yet. Add products in your Bijoux Lune Admin and attach them to a sales channel linked to your publishable key.
          </p>
          <LocalizedClientLink
            href="/"
            className="text-ui-fg-interactive hover:underline"
          >
            Back to home
          </LocalizedClientLink>
        </div>
      )}
    </>
  )
}
