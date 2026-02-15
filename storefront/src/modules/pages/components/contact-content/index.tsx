"use client"

import PageContentLayout from "@modules/layout/components/page-content-layout"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

const contactInfo = [
  { icon: Mail, label: "Email", value: "contact@bijouxlune.com", href: "mailto:contact@bijouxlune.com" },
  { icon: Phone, label: "Phone", value: "+33 (0)1 XX XX XX XX", href: "tel:+33100000000" },
  { icon: MapPin, label: "Address", value: "[Adresse], France" },
  { icon: Clock, label: "Response Time", value: "Within 48 business hours" },
]

export default function ContactContent() {
  return (
    <PageContentLayout title="Contact Us" subtitle="We're Here to Help">
      <section className="space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm text-muted-foreground leading-[1.9] tracking-wide">
            Our customer service team is available to assist you with orders, product enquiries,
            returns, and any other questions. We strive to respond to all enquiries within 48 business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="border border-border bg-card p-8">
            <h2 className="text-xs tracking-[0.15em] uppercase font-semibold text-foreground mb-6">Send a Message</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-medium block mb-2">First Name *</label>
                  <input className="w-full h-10 px-3 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" required />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-medium block mb-2">Last Name *</label>
                  <input className="w-full h-10 px-3 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" required />
                </div>
              </div>
              <div>
                <label className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-medium block mb-2">Email Address *</label>
                <input type="email" className="w-full h-10 px-3 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" required />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-medium block mb-2">Order Number (optional)</label>
                <input className="w-full h-10 px-3 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-medium block mb-2">Subject *</label>
                <input className="w-full h-10 px-3 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" required />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-medium block mb-2">Message *</label>
                <textarea className="w-full min-h-[120px] px-3 py-2 text-xs bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring" required />
              </div>
              <p className="text-[10px] text-muted-foreground">
                By submitting this form, you agree to our <LocalizedClientLink href="/privacy" className="underline hover:text-foreground">Privacy Policy</LocalizedClientLink>.
                Your data will be processed solely to respond to your enquiry.
              </p>
              <button type="submit" className="w-full h-11 bg-primary text-primary-foreground text-[11px] font-semibold tracking-[0.2em] uppercase rounded-md hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6">
            {contactInfo.map((item) => (
              <div key={item.label} className="border border-border bg-card p-6 flex items-start gap-4">
                <item.icon className="h-5 w-5 text-muted-foreground stroke-[1.3] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[11px] tracking-[0.12em] uppercase font-semibold text-foreground mb-1">{item.label}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-xs text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="border border-border bg-card p-6">
              <h3 className="text-[11px] tracking-[0.12em] uppercase font-semibold text-foreground mb-3">Business Hours</h3>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <p>Monday – Friday: 9:00 – 18:00 (CET)</p>
                <p>Saturday: 10:00 – 16:00 (CET)</p>
                <p>Sunday & Public Holidays: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageContentLayout>
  )
}
