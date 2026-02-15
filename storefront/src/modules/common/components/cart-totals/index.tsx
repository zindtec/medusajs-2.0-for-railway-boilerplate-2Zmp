"use client"

import { convertToLocale } from "@lib/util/money"
import { clx } from "@medusajs/ui"
import React from "react"

type CartTotalsProps = {
  totals: {
    total?: number | null
    subtotal?: number | null
    tax_total?: number | null
    currency_code: string
    item_subtotal?: number | null
    shipping_subtotal?: number | null
    discount_subtotal?: number | null
  }
  variant?: "default" | "compact"
}

const CartTotals: React.FC<CartTotalsProps> = ({
  totals,
  variant = "default",
}) => {
  const {
    currency_code,
    total,
    tax_total,
    item_subtotal,
    shipping_subtotal,
    discount_subtotal,
  } = totals

  const isCompact = variant === "compact"
  const rowClass = isCompact ? "text-xs tracking-wide" : "txt-medium text-ui-fg-subtle"
  const labelClass = isCompact ? "text-muted-foreground" : ""
  const valueClass = isCompact ? "text-xs font-medium text-foreground" : ""

  return (
    <div>
      <div className={clx("flex flex-col gap-y-2", rowClass)}>
        <div className="flex items-center justify-between">
          <span className={labelClass}>
            {isCompact ? "Subtotal" : "Subtotal (excl. shipping and taxes)"}
          </span>
          <span
            className={valueClass}
            data-testid="cart-subtotal"
            data-value={item_subtotal || 0}
          >
            {convertToLocale({ amount: item_subtotal ?? 0, currency_code })}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className={labelClass}>Shipping</span>
          <span
            className={valueClass}
            data-testid="cart-shipping"
            data-value={shipping_subtotal || 0}
          >
            {convertToLocale({ amount: shipping_subtotal ?? 0, currency_code })}
          </span>
        </div>
        {!!discount_subtotal && (
          <div className="flex items-center justify-between">
            <span className={labelClass}>Discount</span>
            <span
              className={clx(valueClass, "text-ui-fg-interactive")}
              data-testid="cart-discount"
              data-value={discount_subtotal || 0}
            >
              -{" "}
              {convertToLocale({
                amount: discount_subtotal ?? 0,
                currency_code,
              })}
            </span>
          </div>
        )}
        <div className="flex justify-between items-center">
          <span className={labelClass}>Taxes</span>
          <span
            className={valueClass}
            data-testid="cart-taxes"
            data-value={tax_total || 0}
          >
            {convertToLocale({ amount: tax_total ?? 0, currency_code })}
          </span>
        </div>
      </div>
      <div className="h-px w-full border-b border-gray-200 my-4" />
      <div
        className={clx(
          "flex items-center justify-between mb-2",
          isCompact
            ? "text-foreground"
            : "text-ui-fg-base txt-medium"
        )}
      >
        <span
          className={
            isCompact
              ? "text-sm font-semibold tracking-[0.1em] uppercase text-foreground"
              : ""
          }
        >
          Total
        </span>
        <span
          className={clx(
            isCompact ? "text-base font-semibold text-foreground" : "txt-xlarge-plus"
          )}
          data-testid="cart-total"
          data-value={total || 0}
        >
          {convertToLocale({ amount: total ?? 0, currency_code })}
        </span>
      </div>
      {!isCompact && <div className="h-px w-full border-b border-gray-200 mt-4" />}
    </div>
  )
}

export default CartTotals
