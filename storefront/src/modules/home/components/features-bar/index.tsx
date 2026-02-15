"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

function GiftBoxIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M24 12v24M8 20h32M8 20v16a2 2 0 002 2h28a2 2 0 002-2V20M8 20l4-8a2 2 0 011.8-1.2h20.4a2 2 0 011.8 1.2l4 8" />
      <path d="M24 12l-4 8h16l-4-8a2 2 0 00-1.8-1.2H25.8a2 2 0 00-1.8 1.2z" />
      <path d="M24 20v4M20 24h8" />
    </svg>
  )
}

function SpeechBubblesIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M38 26c0 2.2-1.8 4-4 4h-6l-6 6v-6H14c-2.2 0-4-1.8-4-4V14c0-2.2 1.8-4 4-4h20c2.2 0 4 1.8 4 4v12z" />
      <path d="M28 10H16c-2.2 0-4 1.8-4 4v8c0 2.2 1.8 4 4 4h2v4l4-4h6c2.2 0 4-1.8 4-4v-8c0-2.2-1.8-4-4-4z" />
      <path d="M22 18h8M22 22h6" />
    </svg>
  )
}

function ShoppingBagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14 18H8a2 2 0 00-2 2v20a2 2 0 002 2h32a2 2 0 002-2V20a2 2 0 00-2-2h-6" />
      <path d="M16 18V14a8 8 0 0116 0v4M16 18h16" />
    </svg>
  )
}

function Exchange30Icon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="24" cy="24" r="18" />
      <path d="M24 14v10l6 6M18 34l6-6 6-6" />
      <text
        x="24"
        y="26"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="currentColor"
        stroke="none"
        style={{ fontSize: 10, fontWeight: 700 }}
      >
        30
      </text>
    </svg>
  )
}

const features = [
  {
    icon: GiftBoxIcon,
    title: "Premium Signature Packaging",
    description: (
      <>
        All our jewellery is beautifully wrapped in our signature BijouxLune
        packaging.
      </>
    ),
  },
  {
    icon: SpeechBubblesIcon,
    title: "24/7 Dedicated Customer Service",
    description: (
      <>
        Our Dedicated Advisors are available 24/7 to{" "}
        <LocalizedClientLink href="/contact" className="underline">
          assist you.
        </LocalizedClientLink>
      </>
    ),
  },
  {
    icon: ShoppingBagIcon,
    title: "Complimentary Shipping",
    description: <>We offer complimentary shipping on any orders above £80.</>,
  },
  {
    icon: Exchange30Icon,
    title: "Complimentary 30 Days Exchange",
    description: (
      <>
        You have 30 days to{" "}
        <LocalizedClientLink href="/shipping-returns" className="underline">
          exchange or return
        </LocalizedClientLink>{" "}
        any of our designs.
      </>
    ),
  },
]

export default function FeaturesBar() {
  return (
    <section
      className="w-full bg-[#E0E3EB] py-16 lg:py-[60px] border-0"
      aria-label="BijouxLune services and benefits"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-6 flex justify-center text-black [&_svg]:h-12 [&_svg]:w-12">
                <Icon />
              </div>
              <h3 className="text-xs lg:text-[11px] font-bold tracking-[0.12em] uppercase text-black mb-4 leading-tight">
                {title}
              </h3>
              <p className="text-sm text-black leading-relaxed max-w-[260px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
