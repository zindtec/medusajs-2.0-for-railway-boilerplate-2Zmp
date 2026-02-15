"use client"

import { HttpTypes } from "@medusajs/types"
import Item from "@modules/cart/components/item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart | null
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items

  if (!items?.length) return null

  const sortedItems = [...items].sort((a, b) => {
    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
  })

  return (
    <div className="space-y-4">
      {sortedItems.map((item) => (
        <div
          key={item.id}
          className="border border-border bg-card rounded-[7px]"
        >
          <div className="p-5 lg:p-6 bg-white rounded-[7px]">
            <Item
              item={item}
              currencyCode={cart?.currency_code ?? ""}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default ItemsTemplate
