"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-4 border-b border-border pb-3">{title}</h2>
    <div className="text-xs text-muted-foreground leading-[1.9] space-y-3">{children}</div>
  </div>
)

export default function PrivacyPolicyContent() {
  return (
    <PageContentLayout title="Privacy Policy" subtitle="Data Protection & Your Rights">
      <p className="text-[10px] text-muted-foreground mb-8 text-center">Last updated: February 2026</p>

      <Section title="1. Data Controller">
        <p>BijouxLune SAS is the data controller responsible for the processing of your personal data.</p>
        <p>Registered Address: [Adresse], France · SIRET: [Numéro SIRET]</p>
        <p>Data Protection Officer (DPO): [Nom du DPO] · dpo@bijouxlune.com</p>
      </Section>

      <Section title="2. Legal Framework">
        <p>This Privacy Policy is established in compliance with Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (General Data Protection Regulation — GDPR) and French Law No. 78-17 of 6 January 1978 (Informatique et Libertés), as amended.</p>
      </Section>

      <Section title="3. Data We Collect">
        <p><strong className="text-foreground">Identity Data:</strong> First name, last name, date of birth (optional).</p>
        <p><strong className="text-foreground">Contact Data:</strong> Email address, postal address, telephone number.</p>
        <p><strong className="text-foreground">Transaction Data:</strong> Order history, payment method (card type only — we do not store full card numbers), delivery address.</p>
        <p><strong className="text-foreground">Technical Data:</strong> IP address, browser type, operating system, pages visited, cookies (see Section 9).</p>
        <p><strong className="text-foreground">Communication Data:</strong> Customer service correspondence, newsletter preferences.</p>
      </Section>

      <Section title="4. Purposes & Legal Bases">
        <p><strong className="text-foreground">Contract performance (Art. 6(1)(b) GDPR):</strong> Processing orders, managing your account, providing customer service, handling returns and refunds.</p>
        <p><strong className="text-foreground">Legal obligation (Art. 6(1)(c) GDPR):</strong> Compliance with tax, accounting, and consumer protection regulations.</p>
        <p><strong className="text-foreground">Legitimate interest (Art. 6(1)(f) GDPR):</strong> Fraud prevention, website security and improvement, internal analytics.</p>
        <p><strong className="text-foreground">Consent (Art. 6(1)(a) GDPR):</strong> Marketing communications, non-essential cookies, third-party analytics. You may withdraw consent at any time.</p>
      </Section>

      <Section title="5. Data Recipients">
        <p>Your data may be shared with the following categories of recipients, exclusively for the purposes described above:</p>
        <p>• Payment processors (PCI-DSS compliant) · Delivery carriers · IT hosting providers (EU-based) · Analytics tools (anonymised data) · Legal authorities when required by law.</p>
        <p>We do not sell, rent, or trade your personal data to third parties for marketing purposes.</p>
      </Section>

      <Section title="6. International Transfers">
        <p>Your data is primarily stored and processed within the European Economic Area (EEA). Where transfers outside the EEA are necessary (e.g., certain IT providers), they are subject to Standard Contractual Clauses (SCCs) approved by the European Commission or an adequacy decision, in accordance with Chapter V of the GDPR.</p>
      </Section>

      <Section title="7. Data Retention">
        <p><strong className="text-foreground">Customer accounts:</strong> Data is retained for the duration of the account&apos;s existence, plus 3 years after the last activity for commercial prospecting purposes.</p>
        <p><strong className="text-foreground">Transaction data:</strong> Retained for 10 years as required by French accounting and tax regulations.</p>
        <p><strong className="text-foreground">Cookies & technical data:</strong> Maximum 13 months (in accordance with CNIL recommendations).</p>
        <p><strong className="text-foreground">Customer service correspondence:</strong> 5 years from the last contact.</p>
      </Section>

      <Section title="8. Your Rights (Articles 15–22 GDPR)">
        <p>You have the following rights regarding your personal data:</p>
        <p><strong className="text-foreground">Right of access:</strong> Obtain confirmation of whether your data is processed and receive a copy.</p>
        <p><strong className="text-foreground">Right to rectification:</strong> Correct inaccurate or incomplete data.</p>
        <p><strong className="text-foreground">Right to erasure (&quot;right to be forgotten&quot;):</strong> Request deletion of your data under certain conditions.</p>
        <p><strong className="text-foreground">Right to restriction:</strong> Restrict processing in specific circumstances.</p>
        <p><strong className="text-foreground">Right to data portability:</strong> Receive your data in a structured, commonly used, machine-readable format.</p>
        <p><strong className="text-foreground">Right to object:</strong> Object to processing based on legitimate interest or for direct marketing purposes.</p>
        <p><strong className="text-foreground">Right to withdraw consent:</strong> Where processing is based on consent, you may withdraw it at any time without affecting the lawfulness of prior processing.</p>
        <p>To exercise these rights, contact our DPO at dpo@bijouxlune.com. We will respond within one (1) month. You also have the right to lodge a complaint with the CNIL (Commission Nationale de l&apos;Informatique et des Libertés): www.cnil.fr.</p>
      </Section>

      <Section title="9. Cookies">
        <p>Our website uses cookies and similar technologies. Upon your first visit, a cookie consent banner will allow you to accept or refuse non-essential cookies.</p>
        <p><strong className="text-foreground">Strictly necessary cookies:</strong> Required for the website to function (basket, session). No consent required.</p>
        <p><strong className="text-foreground">Analytics cookies:</strong> Help us understand how visitors interact with our site. Placed only with your consent.</p>
        <p><strong className="text-foreground">Marketing cookies:</strong> Used for targeted advertising. Placed only with your consent.</p>
        <p>You can manage your cookie preferences at any time via the cookie settings accessible in the website footer. Cookie lifespan does not exceed 13 months in accordance with CNIL guidelines.</p>
      </Section>

      <Section title="10. Security">
        <p>We implement appropriate technical and organisational measures to protect your personal data, including SSL/TLS encryption, access controls, regular security audits, and PCI-DSS compliant payment processing. Despite these measures, no system is entirely secure, and we cannot guarantee absolute security.</p>
      </Section>

      <Section title="11. Minors">
        <p>Our services are not directed at individuals under the age of 16. We do not knowingly collect personal data from minors. If we become aware that data has been collected from a minor without parental consent, we will take steps to delete it promptly.</p>
      </Section>

      <Section title="12. Changes to This Policy">
        <p>We reserve the right to update this Privacy Policy at any time. Significant changes will be communicated via email or a prominent notice on our website. We encourage you to review this page periodically.</p>
      </Section>
    </PageContentLayout>
  )
}
