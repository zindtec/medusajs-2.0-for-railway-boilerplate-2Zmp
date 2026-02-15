"use client"

import * as AccordionPrimitive from "@radix-ui/react-accordion"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type FooterSection = {
  title: string
  links: { label: string; href: string }[]
}

export default function FooterLovableAccordion({
  sections,
}: {
  sections: FooterSection[]
}) {
  return (
    <AccordionPrimitive.Root
      type="multiple"
      className="w-full"
    >
      {sections.map((section) => (
        <AccordionPrimitive.Item
          key={section.title}
          value={section.title}
          className="border-white/10 border-b first:border-t-0 last:border-b-0"
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-4 text-[13px] tracking-[0.15em] uppercase font-semibold text-white hover:no-underline outline-none data-[state=open]:[&>.accordion-plus]:hidden data-[state=open]:[&>.accordion-minus]:block">
              {section.title}
              {/* Plus icon (default); hidden when open */}
              <span className="accordion-plus inline-flex h-4 w-4 shrink-0 items-center justify-center text-white/80">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {/* Minus icon; shown when open */}
              <span className="accordion-minus hidden h-4 w-4 shrink-0 items-center justify-center text-white/80">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-close data-[state=open]:animate-accordion-open">
            <ul className="space-y-2.5 pb-4 pt-0">
              {section.links.map((link) => (
                <li key={link.label}>
                  <LocalizedClientLink
                    href={link.href}
                    className="text-xs text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  )
}
