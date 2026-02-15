"use client"

import { TruckFast, ArrowPath, ShieldCheck } from "@medusajs/icons"
import { clx } from "@medusajs/ui"

const TrustBadges = () => {
  const badges = [
    { icon: TruckFast, label: "Free shipping over €50" },
    { icon: ArrowPath, label: "Easy returns" },
    { icon: ShieldCheck, label: "Secure payment" },
  ]

  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border border-border bg-white p-5 rounded-[7px]">
      {badges.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className={clx(
            "flex items-center gap-2 text-muted-foreground",
            "text-[10px] tracking-[0.1em] uppercase"
          )}
        >
          <Icon className="h-3.5 w-3.5" />
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}

export default TrustBadges
