"use client"

import { motion } from "framer-motion"
import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import TrustBadges from "../components/trust-badges"
import GiftGrid from "../components/gift-grid"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const itemCount = cart?.items?.length ?? 0

  return (
    <main className="min-h-screen bg-background pt-[55px] pb-[100px]">
      <div className="container mx-auto px-4 max-w-6xl" data-testid="cart-container">
        {cart?.items?.length ? (
          <>
            {!customer && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="border border-border bg-white p-5 lg:p-6 mb-10 rounded-[7px]"
              >
                <SignInPrompt />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-8"
            >
              <h1 className="text-2xl lg:text-3xl font-semibold tracking-[0.1em] uppercase text-foreground">
                Your bag
              </h1>
              <p className="text-sm text-muted-foreground mt-1 tracking-wide">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-7"
              >
                <ItemsTemplate cart={cart} />
                <GiftGrid />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:col-span-5"
              >
                {cart && cart.region && (
                  <>
                    <Summary cart={cart as HttpTypes.StoreCart & { promotions: HttpTypes.StorePromotion[] }} />
                    <TrustBadges />
                  </>
                )}
              </motion.div>
            </div>
          </>
        ) : (
          <EmptyCartMessage />
        )}
      </div>
    </main>
  )
}

export default CartTemplate
