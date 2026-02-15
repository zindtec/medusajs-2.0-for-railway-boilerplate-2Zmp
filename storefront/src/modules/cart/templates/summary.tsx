"use client"

import { LockClosedSolid, ShieldCheck } from "@medusajs/icons"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="border border-border bg-card sticky top-28 rounded-[7px]">
      <div className="p-5 lg:p-6 bg-white rounded-[7px]">
        <h2 className="text-sm font-semibold tracking-[0.15em] uppercase text-foreground mb-5">
          Order summary
        </h2>

        <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
          Shipping and taxes calculated at checkout
        </p>

        <DiscountCode cart={cart} />

        <Divider className="my-4" />

        <CartTotals totals={cart} variant="compact" />

        <LocalizedClientLink
          href={"/checkout?step=" + step}
          data-testid="checkout-button"
          className="block mt-6 rounded-[7px]"
        >
          <button
            type="button"
            className="w-full bg-black text-white py-3.5 text-[11px] tracking-[0.25em] uppercase font-semibold hover:opacity-90 transition-opacity duration-300 rounded-[7px]"
          >
            Proceed to checkout
          </button>
        </LocalizedClientLink>

        <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
          <LockClosedSolid className="h-3 w-3" />
          <span className="text-[10px] tracking-[0.1em]">
            Secure checkout · SSL encrypted
          </span>
          <ShieldCheck className="h-3 w-3" />
        </div>
      </div>
    </div>
  )
}

export default Summary
