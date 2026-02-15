"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-4 border-b border-border pb-3">{title}</h2>
    <div className="text-xs text-muted-foreground leading-[1.9] space-y-3">{children}</div>
  </div>
)

export default function AccessibilityContent() {
  return (
    <PageContentLayout title="Accessibility Statement" subtitle="Our Commitment to Inclusivity">
      <p className="text-[10px] text-muted-foreground mb-8 text-center">Last updated: February 2026</p>

      <Section title="Our Commitment">
        <p>BijouxLune SAS is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply the relevant accessibility standards.</p>
        <p>This statement applies to the website bijouxlune.com.</p>
      </Section>

      <Section title="Standards Applied">
        <p>We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, as referenced by the European Accessibility Act (Directive (EU) 2019/882) and the French law RGAA (Référentiel Général d&apos;Amélioration de l&apos;Accessibilité).</p>
      </Section>

      <Section title="Measures Taken">
        <p>BijouxLune takes the following measures to ensure accessibility:</p>
        <p>• <strong className="text-foreground">Semantic HTML:</strong> We use proper HTML elements and ARIA attributes to ensure assistive technologies can accurately interpret content.</p>
        <p>• <strong className="text-foreground">Keyboard Navigation:</strong> All interactive elements are accessible via keyboard. Focus indicators are provided for navigation.</p>
        <p>• <strong className="text-foreground">Colour Contrast:</strong> We maintain minimum contrast ratios of 4.5:1 for normal text and 3:1 for large text, in line with WCAG 2.1 AA.</p>
        <p>• <strong className="text-foreground">Alternative Text:</strong> Meaningful images include descriptive alt text. Decorative images are marked accordingly.</p>
        <p>• <strong className="text-foreground">Responsive Design:</strong> The website is designed to be usable at various zoom levels (up to 200%) and across different screen sizes and devices.</p>
        <p>• <strong className="text-foreground">Forms:</strong> All form fields include descriptive labels, clear error messages, and logical tab order.</p>
        <p>• <strong className="text-foreground">Media:</strong> Where applicable, multimedia content includes captions or transcripts.</p>
      </Section>

      <Section title="Conformance Status">
        <p>The website bijouxlune.com is <strong className="text-foreground">partially conformant</strong> with WCAG 2.1 Level AA. &quot;Partially conformant&quot; means that some content does not fully conform to the accessibility standard. We are actively working to address identified gaps.</p>
      </Section>

      <Section title="Known Limitations">
        <p>Despite our best efforts, some areas may not yet be fully accessible:</p>
        <p>• Some third-party content (embedded payment forms, social media widgets) may not meet all accessibility standards.</p>
        <p>• Certain complex interactive elements (carousels, filtering menus) are being progressively enhanced.</p>
        <p>• Older PDF documents may not be fully accessible; we are working to remediate these.</p>
        <p>We are committed to resolving these issues and welcome feedback to help prioritise improvements.</p>
      </Section>

      <Section title="Feedback & Contact">
        <p>We welcome your feedback on the accessibility of bijouxlune.com. If you encounter any accessibility barriers or have suggestions for improvement, please contact us:</p>
        <p>Email: <a href="mailto:accessibility@bijouxlune.com" className="underline hover:text-foreground">accessibility@bijouxlune.com</a></p>
        <p>Postal Address: BijouxLune SAS, [Adresse], France</p>
        <p>We will endeavour to respond within 10 business days and provide an appropriate solution.</p>
      </Section>

      <Section title="Enforcement Procedure">
        <p>If you are not satisfied with our response, you have the right to file a complaint with the Défenseur des Droits (French Rights Defender):</p>
        <p>Website: <a href="https://www.defenseurdesdroits.fr" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">www.defenseurdesdroits.fr</a></p>
        <p>Address: Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07</p>
        <p>Telephone: 09 69 39 00 00</p>
      </Section>

      <Section title="Technical Specifications">
        <p>This website relies on the following technologies for conformance with WCAG 2.1:</p>
        <p>• HTML5 · CSS3 · JavaScript (ES2020+) · WAI-ARIA 1.1</p>
        <p>The website is tested with: screen readers (NVDA, VoiceOver), keyboard-only navigation, browser zoom (up to 200%), and automated accessibility testing tools.</p>
      </Section>
    </PageContentLayout>
  )
}
