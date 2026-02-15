"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"

import SortProducts, { SortOptions } from "./sort-products"

type RefinementListProps = {
  sortBy: SortOptions
  search?: boolean
  layout?: "sidebar" | "inline"
  'data-testid'?: string
}

const RefinementList = ({ sortBy, layout = "sidebar", 'data-testid': dataTestId }: RefinementListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const setQueryParams = (name: string, value: string) => {
    const query = createQueryString(name, value)
    router.push(`${pathname}?${query}`)
  }

  const wrapperClass =
    layout === "inline"
      ? "flex flex-row items-center gap-x-4 flex-wrap"
      : "flex small:flex-col gap-12 py-4 mb-8 small:px-0 pl-6 small:min-w-[250px] small:ml-[1.675rem]"

  return (
    <div className={wrapperClass}>
      <SortProducts
        sortBy={sortBy}
        setQueryParams={setQueryParams}
        layout={layout}
        data-testid={dataTestId}
      />
    </div>
  )
}

export default RefinementList
