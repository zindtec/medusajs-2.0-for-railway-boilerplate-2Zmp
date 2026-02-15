"use client"

import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { Minus, Plus } from "@medusajs/icons"
import { clx } from "@medusajs/ui"
import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type FooterNavItem = { label: string; href: string }
type FooterNavSection = { title: string; items: FooterNavItem[] }

const FOOTER_SECTIONS: FooterNavSection[] = [
  {
    title: "CUSTOMER SERVICE",
    items: [
      { label: "Customer Care", href: "/contact" },
      { label: "Shipping", href: "/shipping" },
      { label: "Payment", href: "/payment" },
      { label: "Returns", href: "/returns" },
      { label: "Gift Card", href: "/gift-card" },
    ],
  },
  {
    title: "MY BIJOUXLUNE",
    items: [
      { label: "Login", href: "/account" },
      { label: "Sign Up", href: "/account" },
      { label: "My orders", href: "/account/orders" },
      { label: "Wishlist", href: "/account" },
    ],
  },
  {
    title: "CATALOGUE",
    items: [],
  },
  {
    title: "INSPIRATIONS",
    items: [
      { label: "Hoop earrings", href: "/store" },
      { label: "Jewels with pearls", href: "/store" },
      { label: "Jewels with stones", href: "/store" },
      { label: "Chain Bracelets", href: "/store" },
      { label: "For Mum", href: "/store" },
      { label: "Valentine's Day Gift Guide", href: "/store" },
    ],
  },
  {
    title: "DISCOVER BIJOUXLUNE",
    items: [
      { label: "Stories", href: "/stories" },
      { label: "The Maison", href: "/the-maison" },
      { label: "Creativity and design", href: "/creativity" },
      { label: "Craftsmanship and techniques", href: "/craftsmanship" },
      { label: "The area", href: "/the-area" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
]

export default function FooterMobileAccordion() {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className="tp-footer-mobile-accordion border-b border-ui-border-base"
    >
      {FOOTER_SECTIONS.map((section, i) => (
        <AccordionPrimitive.Item
          key={section.title}
          value={`section-${i}`}
          className={clx(
            "group border-t border-ui-border-base",
            "py-3"
          )}
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="flex w-full items-center justify-between gap-4 outline-none">
              <span className="tp-footer-mobile-menu-title">
                {section.title}
              </span>
              <span className="tp-footer-mobile-plus-icon flex items-center justify-center w-6 h-6 text-ui-fg-muted group-data-[state=open]:hidden">
                <Plus />
              </span>
              <span className="hidden w-6 h-6 items-center justify-center text-ui-fg-muted group-data-[state=open]:flex">
                <Minus />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-close data-[state=open]:animate-accordion-open">
            {section.items.length > 0 ? (
              <ul className="tp-footer-mobile-nav-list">
                {section.items.map((item) => (
                  <li key={item.label}>
                    <LocalizedClientLink href={item.href}>
                      {item.label}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  )
}
