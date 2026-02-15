"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

const faqSections = [
  {
    title: "Orders & Shipping",
    items: [
      { q: "How long does delivery take?", a: "Standard delivery within France takes 3–5 business days. European deliveries take 5–10 business days depending on your location. All orders are fully tracked and insured." },
      { q: "Do you offer free shipping?", a: "Yes, we offer free standard shipping on all orders above €80 within France and across Europe. Orders below €80 are subject to a flat-rate shipping fee displayed at checkout." },
      { q: "Can I track my order?", a: "Absolutely. Once your order is dispatched, you will receive a confirmation email with a tracking number and link to monitor your delivery in real time." },
      { q: "Do you ship outside of Europe?", a: "Currently, we deliver exclusively within the European Union. We are working to expand our delivery regions and will announce updates on our website." },
    ],
  },
  {
    title: "Returns & Exchanges",
    items: [
      { q: "What is your return policy?", a: "In accordance with EU consumer protection law, you have a 14-day right of withdrawal from the date of receipt. Items must be returned in their original, unworn condition with all packaging and tags intact. Personalised or engraved items are excluded from returns unless defective." },
      { q: "How do I initiate a return?", a: "Please contact our customer service team at contact@bijouxlune.com with your order number. We will provide a prepaid return label and instructions within 48 business hours." },
      { q: "When will I receive my refund?", a: "Refunds are processed within 14 days of receiving the returned item. The refund will be credited to your original payment method. Please allow an additional 3–5 business days for your bank to process the transaction." },
      { q: "Can I exchange an item?", a: "Yes, we offer exchanges within 30 days of receipt. Please contact us to arrange an exchange for a different size or style, subject to availability." },
    ],
  },
  {
    title: "Products & Quality",
    items: [
      { q: "Is your silver certified?", a: "Yes, all our silver jewelry is made from certified Sterling Silver 925 (92.5% pure silver). Each piece is hallmarked in accordance with European standards and comes with a certificate of authenticity." },
      { q: "Are your gemstones genuine?", a: "All gemstones used in BijouxLune pieces are genuine, natural stones. We provide authenticity documentation upon request and guarantee the quality and provenance of every stone." },
      { q: "How should I care for my jewelry?", a: "We recommend storing your jewelry in the BijouxLune pouch or box provided. Avoid exposure to perfumes, chemicals, and moisture. Clean gently with a soft, dry cloth. For detailed care instructions, please refer to the care guide included with your order." },
      { q: "Do you offer a warranty?", a: "Yes, all BijouxLune pieces come with a 2-year warranty covering manufacturing defects. This warranty does not cover damage resulting from misuse, negligence, or normal wear and tear. For warranty claims, please contact our customer service team." },
    ],
  },
  {
    title: "Payments & Security",
    items: [
      { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, PayPal, Klarna (Buy Now, Pay Later), and Apple Pay. All transactions are processed through secure, PCI-DSS compliant payment gateways." },
      { q: "Is my payment information secure?", a: "Absolutely. We use SSL/TLS encryption to protect all data transmitted on our website. We do not store your payment card details on our servers. All payment processing is handled by certified third-party providers." },
      { q: "Do you offer gift cards?", a: "Yes, BijouxLune e-gift cards are available in various denominations. They are delivered instantly via email and can be redeemed on any purchase. Gift cards are valid for 12 months from the date of purchase." },
    ],
  },
  {
    title: "Account & Privacy",
    items: [
      { q: "Do I need an account to place an order?", a: "No, you can checkout as a guest. However, creating an account allows you to track orders, save preferences, build a wishlist, and enjoy a faster checkout experience." },
      { q: "How is my personal data used?", a: "Your data is processed in strict compliance with the GDPR and French data protection regulations. We only collect data necessary to fulfil your order and improve your experience. Please refer to our Privacy Policy for full details." },
      { q: "How can I delete my account?", a: "You may request account deletion at any time by contacting us at contact@bijouxlune.com. Your personal data will be permanently removed within 30 days, in accordance with GDPR requirements." },
    ],
  },
]

export default function FAQContent() {
  return (
    <PageContentLayout title="Frequently Asked Questions" subtitle="How Can We Help?">
      <section className="space-y-10">
        <div className="text-center max-w-2xl mx-auto mb-4">
          <p className="text-sm text-muted-foreground leading-[1.9] tracking-wide">
            Find answers to common questions below. If you need further assistance,
            please don&apos;t hesitate to <LocalizedClientLink href="/contact" className="underline hover:text-foreground transition-colors">contact us</LocalizedClientLink>.
          </p>
        </div>

        {faqSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-4 border-b border-border pb-3">
              {section.title}
            </h2>
            <AccordionPrimitive.Root type="multiple" className="w-full">
              {section.items.map((item) => (
                <AccordionPrimitive.Item key={item.q} value={item.q} className="group border-b border-border last:border-b-0">
                  <AccordionPrimitive.Header>
                    <AccordionPrimitive.Trigger className="flex w-full items-center justify-between py-4 text-left text-xs tracking-wide font-medium text-foreground hover:no-underline">
                      <span>{item.q}</span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Content className="overflow-hidden text-xs data-[state=closed]:animate-accordion-close data-[state=open]:animate-accordion-open">
                    <p className="text-muted-foreground leading-[1.9] pb-2">{item.a}</p>
                  </AccordionPrimitive.Content>
                </AccordionPrimitive.Item>
              ))}
            </AccordionPrimitive.Root>
          </div>
        ))}
      </section>
    </PageContentLayout>
  )
}
