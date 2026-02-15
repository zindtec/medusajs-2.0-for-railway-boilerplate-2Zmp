import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <section
      className="pt-5 pb-16 lg:pt-5 lg:pb-24 content-container px-[5px]"
      data-testid="category-container"
    >
      <div className="container mx-auto px-[11px]">
        <div className="flex flex-col small:flex-row items-center small:items-center justify-start small:justify-between gap-[10px] mb-[25px]">
          <div className="text-center small:text-left h-[36px]">
            <h1
              className="text-[22px] lg:text-3xl tracking-[0.1em] uppercase font-semibold"
              data-testid="store-page-title"
            >
              All products
            </h1>
            <div className="w-16 h-px bg-foreground mt-4 small:mt-4 small:mx-0 mx-auto" />
          </div>
          <RefinementList sortBy={sort} layout="inline" />
        </div>
        <Suspense fallback={<SkeletonProductGrid />}>
          <PaginatedProducts
            sortBy={sort}
            page={pageNumber}
            countryCode={countryCode}
          />
        </Suspense>
      </div>
    </section>
  )
}

export default StoreTemplate
