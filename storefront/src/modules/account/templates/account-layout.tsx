import React from "react"

import { HttpTypes } from "@medusajs/types"

import AccountNav from "@modules/account/components/account-nav"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({ customer, children }) => {
  // Only show account sidebar (Overview, Profile, Addresses, Orders, Log out) when user is logged in
  if (!customer) {
    return (
      <div className="py-12 max-w-[967px] mx-auto" data-testid="account-page">
        {children}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 small:grid-cols-[240px_1fr] py-12 max-w-[967px] mx-auto" data-testid="account-page">
      <div>
        <AccountNav customer={customer} />
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

export default AccountLayout
