import { Metadata } from "next"

import { listCartOptions, retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import { getBaseURL } from "@lib/util/env"
import { StoreCartShippingOption } from "@medusajs/types"
import CartMismatchBanner from "@modules/layout/components/cart-mismatch-banner"
import MainContentOffset from "@modules/layout/components/main-content-offset"
import NavbarScrollWrapper from "@modules/layout/components/navbar-scroll-wrapper"
import { HeaderScrollProvider } from "@modules/layout/context/header-scroll-context"
import FeaturesBarAboveFooter from "@modules/layout/components/features-bar-above-footer"
import Footer from "@modules/layout/templates/footer"
import Nav from "@modules/layout/templates/nav"
import FreeShippingPriceNudge from "@modules/shipping/components/free-shipping-price-nudge"

// Prevent build-time fetch to backend (no API available in Docker build)
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function PageLayout(props: { children: React.ReactNode }) {
  const customer = await retrieveCustomer()
  const cart = await retrieveCart()
  let shippingOptions: StoreCartShippingOption[] = []

  if (cart) {
    const { shipping_options } = await listCartOptions()

    shippingOptions = shipping_options
  }

  return (
    <HeaderScrollProvider>
      <div className="w-full" style={{ backgroundColor: "rgba(241, 242, 244, 1)" }}>
        <NavbarScrollWrapper>
          <Nav />
        </NavbarScrollWrapper>
        {customer && cart && (
          <CartMismatchBanner customer={customer} cart={cart} />
        )}

        {cart && (
          <FreeShippingPriceNudge
            variant="popup"
            cart={cart}
            shippingOptions={shippingOptions}
          />
        )}
        <MainContentOffset>{props.children}</MainContentOffset>
        <FeaturesBarAboveFooter />
        <Footer />
      </div>
    </HeaderScrollProvider>
  )
}
