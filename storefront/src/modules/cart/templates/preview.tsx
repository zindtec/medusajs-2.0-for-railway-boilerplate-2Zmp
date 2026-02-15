"use client"

import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"

import Item from "@modules/cart/components/item"

type ItemsTemplateProps = {
  cart: HttpTypes.StoreCart
}

const ItemsPreviewTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart.items
  const hasOverflow = items && items.length > 4

  return (
    <div
      className={clx("flex flex-col gap-4", {
        "pl-[1px] overflow-y-scroll overflow-x-hidden no-scrollbar max-h-[420px]":
          hasOverflow,
      })}
      data-testid="items-table"
    >
      {items
        ? items
            .sort((a, b) => {
              return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
            })
            .map((item) => {
              return (
                <Item
                  key={item.id}
                  item={item}
                  type="preview"
                  currencyCode={cart.currency_code}
                />
              )
            })
        : repeat(5).map((i) => (
            <div
              key={i}
              className="flex gap-5"
              data-testid="skeleton-product-row"
            >
              <div className="w-16 h-20 shrink-0 bg-ui-bg-component animate-pulse" />
              <div className="flex-1 flex flex-col gap-2 min-w-0">
                <div className="h-4 w-32 bg-ui-bg-component animate-pulse" />
                <div className="h-3 w-24 bg-ui-bg-component animate-pulse" />
              </div>
            </div>
          ))}
    </div>
  )
}

export default ItemsPreviewTemplate
