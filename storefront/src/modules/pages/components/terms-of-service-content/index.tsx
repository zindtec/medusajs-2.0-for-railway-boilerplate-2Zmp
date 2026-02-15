"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-4 border-b border-border pb-3">{title}</h2>
    <div className="text-xs text-muted-foreground leading-[1.9] space-y-3">{children}</div>
  </div>
)

export default function TermsOfServiceContent() {
  return (
    <PageContentLayout title="Terms of Service" subtitle="Website Usage Terms">
      <p className="text-[10px] text-muted-foreground mb-8 text-center">Last updated: February 2026</p>

      <Section title="1. Acceptance">
        <p>By accessing and using the bijouxlune.com website (hereinafter &quot;the Website&quot;), you agree to be bound by these Terms of Service. If you do not agree, please refrain from using the Website.</p>
      </Section>

      <Section title="2. Website Access">
        <p>The Seller endeavours to ensure the Website is accessible 24 hours a day, 7 days a week. However, access may be interrupted for maintenance, updates, or technical reasons beyond the Seller&apos;s control. The Seller shall not be liable for any interruption or unavailability of the Website.</p>
      </Section>

      <Section title="3. User Accounts">
        <p>To create an account, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your credentials and for all activity under your account. Notify us immediately at contact@bijouxlune.com if you suspect unauthorised access.</p>
        <p>The Seller reserves the right to suspend or terminate accounts that violate these Terms or are used fraudulently.</p>
      </Section>

      <Section title="4. Intellectual Property">
        <p>All elements of the Website — including but not limited to text, photographs, illustrations, logos, trademarks, designs, layout, software, and source code — are the exclusive property of BijouxLune SAS or its licensors and are protected by French and international intellectual property laws.</p>
        <p>Any reproduction, representation, modification, distribution, or exploitation of all or part of the Website content, by any means and on any medium, without the prior written authorisation of the Seller, is strictly prohibited and constitutes an infringement punishable by law.</p>
      </Section>

      <Section title="5. User Conduct">
        <p>Users agree not to: (a) use the Website for unlawful purposes; (b) attempt to gain unauthorised access to any systems; (c) transmit malware, viruses, or harmful code; (d) engage in scraping, data mining, or automated data collection; (e) impersonate another person or misrepresent affiliation; (f) submit false or misleading information.</p>
      </Section>

      <Section title="6. Third-Party Links">
        <p>The Website may contain links to third-party websites. These links are provided for convenience only and do not imply endorsement. The Seller is not responsible for the content, accuracy, or practices of external sites.</p>
      </Section>

      <Section title="7. Limitation of Liability">
        <p>The Website and its content are provided &quot;as is&quot; without warranties of any kind. The Seller shall not be liable for indirect, incidental, or consequential damages arising from use of or inability to use the Website.</p>
        <p>The Seller does not warrant that the Website will be error-free, uninterrupted, or free of viruses or other harmful components.</p>
      </Section>

      <Section title="8. Modifications">
        <p>The Seller reserves the right to modify these Terms at any time. Changes take effect upon publication on the Website. Continued use after changes constitutes acceptance.</p>
      </Section>

      <Section title="9. Applicable Law & Jurisdiction">
        <p>These Terms are governed by French law. Any dispute arising from the use of the Website shall be subject to the exclusive jurisdiction of the competent French courts, subject to mandatory consumer protection provisions.</p>
        <p>For EU consumers: The European Online Dispute Resolution platform is available at <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">https://ec.europa.eu/consumers/odr</a>.</p>
      </Section>
    </PageContentLayout>
  )
}
