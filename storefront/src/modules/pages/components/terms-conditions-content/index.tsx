"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-4 border-b border-border pb-3">{title}</h2>
    <div className="text-xs text-muted-foreground leading-[1.9] space-y-3">{children}</div>
  </div>
)

export default function TermsConditionsContent() {
  return (
    <PageContentLayout title="Terms & Conditions" subtitle="General Conditions of Sale">
      <p className="text-[10px] text-muted-foreground mb-8 text-center">Last updated: February 2026</p>

      <Section title="Article 1 — Legal Identification">
        <p>BijouxLune SAS, a simplified joint-stock company registered in France.</p>
        <p>Registered Address: [Adresse du siège social], France</p>
        <p>SIRET: [Numéro SIRET] · RCS: [Ville] B [Numéro RCS]</p>
        <p>TVA Intracommunautaire: [Numéro TVA]</p>
        <p>Share Capital: [Montant] €</p>
        <p>Publication Director: [Nom]</p>
        <p>Contact: contact@bijouxlune.com · +33 (0)1 XX XX XX XX</p>
      </Section>

      <Section title="Article 2 — Scope & Acceptance">
        <p>These General Conditions of Sale (hereinafter &quot;GCS&quot;) govern all sales of products offered by BijouxLune SAS (hereinafter &quot;the Seller&quot;) through the website bijouxlune.com to any natural person acting for purposes outside their commercial, industrial, artisanal, or independent professional activity (hereinafter &quot;the Customer&quot;).</p>
        <p>By placing an order, the Customer acknowledges having read, understood, and accepted these GCS without reservation. These GCS prevail over any other conditions, except with the prior, express, and written consent of the Seller.</p>
        <p>The Seller reserves the right to modify these GCS at any time. The applicable conditions are those in force on the date the order is placed.</p>
      </Section>

      <Section title="Article 3 — Products">
        <p>The products offered for sale are described with the greatest accuracy possible. Photographs are for illustrative purposes and do not constitute a contractual element. In the event of a discrepancy between the photograph and the product description, the description shall prevail.</p>
        <p>All products are certified Sterling Silver 925 and feature genuine gemstones, unless otherwise stated. Certificates of authenticity are available upon request.</p>
        <p>Products are offered subject to availability. In the event of unavailability after an order has been placed, the Customer will be informed without delay and offered a full refund within 14 days.</p>
      </Section>

      <Section title="Article 4 — Prices">
        <p>Prices are indicated in Euros (€) and include all taxes (TTC — Toutes Taxes Comprises). Shipping costs are indicated separately before the order is confirmed.</p>
        <p>The Seller reserves the right to modify prices at any time. The price applicable to the order is the price in force at the time of order validation.</p>
      </Section>

      <Section title="Article 5 — Orders">
        <p>The order process comprises the following steps: (1) product selection and addition to basket; (2) review of basket contents; (3) entry of delivery information; (4) selection of payment method; (5) review and acceptance of GCS; (6) order confirmation and payment.</p>
        <p>The sale is concluded upon confirmation of payment. An order confirmation email, summarising the order details and these GCS, will be sent to the Customer.</p>
        <p>The Seller reserves the right to cancel or refuse any order in the event of an existing dispute, incomplete information, abnormal order patterns, or suspected fraud.</p>
      </Section>

      <Section title="Article 6 — Payment">
        <p>Payment is due in full at the time of order. Accepted payment methods include Visa, Mastercard, American Express, PayPal, Klarna, and Apple Pay.</p>
        <p>All transactions are secured via SSL/TLS encryption and processed by PCI-DSS compliant payment providers. The Seller does not store payment card data on its servers.</p>
      </Section>

      <Section title="Article 7 — Delivery">
        <p>Products are delivered to the address provided by the Customer during the order process. The Seller delivers within France and across the European Union.</p>
        <p>Indicative delivery times: France: 3–5 business days · EU: 5–10 business days. These timeframes begin from the date of dispatch confirmation. The Seller shall not be liable for delays caused by the carrier or events beyond its control (force majeure).</p>
        <p>In the event of non-delivery within 30 days of the order date, the Customer may cancel the order and obtain a full refund in accordance with Article L216-2 of the French Consumer Code.</p>
        <p>The Customer must inspect the parcel upon delivery. Any damage or non-conformity must be reported within 48 hours of receipt.</p>
      </Section>

      <Section title="Article 8 — Right of Withdrawal">
        <p>In accordance with Articles L221-18 to L221-28 of the French Consumer Code and EU Directive 2011/83/EU, the Customer has the right to withdraw from the purchase within fourteen (14) calendar days from the date of receipt of the goods, without providing any reason and without incurring any penalty.</p>
        <p>To exercise this right, the Customer must notify the Seller of their decision by email at contact@bijouxlune.com or by post, using the model withdrawal form or any other unambiguous declaration.</p>
        <p>Products must be returned in their original condition, unworn, with all tags and packaging intact, within 14 days of the withdrawal notification. Return shipping costs are borne by the Customer unless the item is defective.</p>
        <p>The Seller shall reimburse the Customer within 14 days of receiving the returned goods, using the same payment method as the original transaction.</p>
        <p><strong className="text-foreground">Exclusions:</strong> Personalised, engraved, or made-to-order items are excluded from the right of withdrawal in accordance with Article L221-28 of the French Consumer Code, unless defective.</p>
      </Section>

      <Section title="Article 9 — Warranty">
        <p><strong className="text-foreground">Legal Warranty of Conformity:</strong> In accordance with Articles L217-4 to L217-14 of the French Consumer Code, the Customer benefits from the legal warranty of conformity for a period of two (2) years from the date of delivery. The Customer is not required to prove the defect during this period.</p>
        <p><strong className="text-foreground">Warranty Against Hidden Defects:</strong> In accordance with Articles 1641 to 1649 of the French Civil Code, the Customer may seek remedy for hidden defects rendering the product unfit for its intended use. Action must be initiated within two (2) years of discovering the defect.</p>
        <p><strong className="text-foreground">Commercial Warranty:</strong> BijouxLune additionally offers a 2-year commercial warranty covering manufacturing defects. This warranty does not cover damage resulting from misuse, negligence, normal wear and tear, or improper care.</p>
      </Section>

      <Section title="Article 10 — Liability">
        <p>The Seller shall not be held liable for damages resulting from misuse, negligence, or failure to follow care instructions provided with the products.</p>
        <p>The Seller&apos;s total liability shall not exceed the purchase price of the product(s) in question.</p>
        <p>The Seller shall not be liable for events of force majeure as defined by Article 1218 of the French Civil Code.</p>
      </Section>

      <Section title="Article 11 — Intellectual Property">
        <p>All content on the bijouxlune.com website (text, images, logos, designs, videos, graphics) is the exclusive property of BijouxLune SAS and is protected by French and international intellectual property law. Any reproduction, distribution, modification, or use without prior written authorisation is strictly prohibited.</p>
      </Section>

      <Section title="Article 12 — Personal Data">
        <p>The Seller collects and processes personal data in accordance with Regulation (EU) 2016/679 (GDPR) and French Law No. 78-17 of 6 January 1978 (Informatique et Libertés). For complete information on data processing, please refer to our <LocalizedClientLink href="/privacy" className="underline hover:text-foreground">Privacy Policy</LocalizedClientLink>.</p>
      </Section>

      <Section title="Article 13 — Mediation & Disputes">
        <p>In the event of a dispute, the Customer is invited to first contact the Seller to seek an amicable resolution.</p>
        <p>In accordance with Articles L611-1 to L616-3 of the French Consumer Code, the Customer may refer the matter to a consumer mediator free of charge. The appointed mediator: [Nom du médiateur] — [Coordonnées du médiateur].</p>
        <p>The European Online Dispute Resolution platform is available at: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">https://ec.europa.eu/consumers/odr</a></p>
        <p>In the absence of an amicable resolution, disputes shall be subject to the exclusive jurisdiction of the competent French courts, in accordance with applicable law.</p>
      </Section>

      <Section title="Article 14 — Applicable Law">
        <p>These GCS are governed by and construed in accordance with French law. The application of the United Nations Convention on Contracts for the International Sale of Goods is expressly excluded.</p>
      </Section>
    </PageContentLayout>
  )
}
