"use client"

import { useState } from "react"
import { XMark } from "@medusajs/icons"
import { clx } from "@medusajs/ui"
import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { deleteLineItem } from "@lib/data/cart"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import ErrorMessage from "@modules/checkout/components/error-message"
import NativeSelect from "@modules/common/components/native-select"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
  currencyCode: string
}

const Item = ({ item, type = "full", currencyCode }: ItemProps) => {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [removing, setRemoving] = useState(false)

  const changeQuantity = async (quantity: number) => {
    setError(null)
    setUpdating(true)
    await updateLineItem({
      lineId: item.id,
      quantity,
    })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setUpdating(false)
      })
  }

  const maxQtyFromInventory = 10
  const maxQuantity = item.variant?.manage_inventory ? 10 : maxQtyFromInventory

  return (
    <div className="flex gap-5 pt-2.5" data-testid="product-row">
      <LocalizedClientLink
        href={`/products/${item.product_handle}`}
        className={clx(
          "shrink-0 overflow-hidden bg-secondary",
          type === "preview" ? "w-16 h-20" : "w-28 h-36 lg:w-32 lg:h-40"
        )}
      >
        <Thumbnail
          thumbnail={item.thumbnail}
          images={item.variant?.product?.images}
          size="square"
          className="!p-0 !shadow-none w-full h-full rounded-none"
        />
      </LocalizedClientLink>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <LocalizedClientLink href={`/products/${item.product_handle}`}>
                <h3
                  className="text-sm font-semibold tracking-[0.1em] uppercase text-foreground"
                  data-testid="product-title"
                >
                  {item.product_title}
                </h3>
              </LocalizedClientLink>
              <LineItemOptions
                variant={item.variant}
                data-testid="product-variant"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setRemoving(true)
                deleteLineItem(item.id).finally(() => setRemoving(false))
              }}
              disabled={removing}
              className="p-1.5 hover:bg-secondary transition-colors shrink-0 disabled:opacity-50"
              aria-label="Remove item"
              data-testid="product-delete-button"
            >
              {removing ? (
                <Spinner className="h-4 w-4 text-muted-foreground" />
              ) : (
                <XMark className="h-4 w-4 text-muted-foreground" />
              )}
            </button>
          </div>
        </div>

        {type === "full" && (
          <div className="flex items-end justify-between mt-4">
            <div className="flex gap-2 items-center w-20">
              <NativeSelect
                value={item.quantity}
                onChange={(e) => changeQuantity(parseInt(e.target.value))}
                className="h-9 text-xs tracking-wider border-border bg-background min-w-0 w-full"
                data-testid="product-select-button"
              >
                {Array.from(
                  { length: Math.min(maxQuantity, 10) },
                  (_, i) => (
                    <option value={i + 1} key={i + 1}>
                      {i + 1}
                    </option>
                  )
                )}
              </NativeSelect>
              {updating && <Spinner />}
            </div>
            <div className="text-right">
              <LineItemPrice
                item={item}
                style="tight"
                currencyCode={currencyCode}
              />
              <ErrorMessage error={error} data-testid="product-error-message" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Item
