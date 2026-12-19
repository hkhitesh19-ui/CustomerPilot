import type { Metadata } from "next";
import { FloatingActions } from "@/components/FloatingActions";
import { ArrowRightIcon, CheckIcon, SparkleIcon, WhatsAppIcon } from "@/components/Icons";
import { Plans } from "@/components/Plans";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CompareTable } from "@/components/packages/CompareTable";
import { RateList } from "@/components/packages/RateList";
import { site } from "@/lib/content";
import {
  addOnGroups,
  comparisonSections,
  hostingRows,
  maintenanceRates,
  packageColumns,
  paymentTerms,
  renewalRates,
  revisionTerms,
  termsSections,
  threeDFeatures,
} from "@/lib/packages";

export const metadata: Metadata = {
  title: "Website Packages & Pricing 2026 | CustomerPilot",
  description:
    "Six website packages with clear pricing: Mini, Starter, Business, Professional, E-commerce and 3D Interactive. Compare features, hosting, add-ons and terms.",
};

const anchors = [
  { label: "Packages", href: "#plans" },
  { label: "Compare", href: "#compare" },
  { label: "Hosting", href: "#hosting" },
  { label: "Add-ons", href: "#addons" },
  { label: "Terms", href: "#terms" },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#0b6bf2]">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-display text-[24px] font-bold tracking-tight text-[#0b1b3f] sm:text-[28px]">
        {title}
      </h2>
      {description && <p className="mt-2 text-[13px] leading-relaxed text-[#5a6784]">{description}</p>}
    </div>
  );
}

export default function PackagesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-[#0b1b3f] py-16 text-white sm:py-20">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#0b6bf2]/25 blur-[110px]" />
            <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#22e0d5]/20 blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-[1200px] px-4">
            <div className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-1.5">
              <SparkleIcon className="h-3.5 w-3.5 text-[#22e0d5]" />
              <span className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/80">
                Christmas Special 2026
              </span>
            </div>

            <h1 className="mt-5 max-w-3xl font-display text-[30px] font-extrabold leading-[1.12] tracking-tight sm:text-[44px]">
              Website packages with pricing you can plan around
            </h1>
            <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-white/65 sm:text-[15px]">
              Six packages, from a one-page site to a custom 3D experience. Up to 50% off until 31 December
              2026. Every price is in INR and exclusive of 18% GST.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  "Hi CustomerPilot, I want to know more about the Christmas website packages.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b6bf2] to-[#18c2e0] px-5 py-3 font-display text-[12.5px] font-bold text-white shadow-[0_18px_34px_-18px_rgba(11,107,242,0.95)] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book on WhatsApp
              </a>
              <a
                href="#compare"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-display text-[12.5px] font-bold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                Compare all features
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Maximum discount", value: "50% OFF" },
                { label: "Offer window", value: "15 – 31 Dec" },
                { label: "Packages", value: "6 options" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <dt className="text-[10.5px] uppercase tracking-[0.12em] text-white/45">{item.label}</dt>
                  <dd className="mt-1 font-display text-[15px] font-bold text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <nav className="sticky top-[76px] z-30 border-b border-[#e6ebf5] bg-white/92 backdrop-blur-md">
          <div className="no-scrollbar mx-auto flex max-w-[1200px] items-center gap-1.5 overflow-x-auto px-4 py-2.5">
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="shrink-0 rounded-full px-3.5 py-1.5 font-display text-[12px] font-semibold text-[#42506b] transition-colors hover:bg-[#f2f6fd] hover:text-[#0b6bf2]"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        </nav>

        <Plans />

        <section id="compare" className="scroll-mt-[124px] bg-white py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionTitle
              eyebrow="Feature comparison"
              title="What is included in each package"
              description="Scroll sideways on smaller screens. Every package is quoted on its own scope, and anything marked as an add-on is billed separately."
            />

            <div className="space-y-12">
              {comparisonSections.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-32">
                  <h3 className="mb-3 font-display text-[15px] font-bold text-[#0b1b3f]">{section.title}</h3>
                  {section.note && (
                    <p className="mb-3 max-w-2xl text-[12px] leading-relaxed text-[#6b7794]">{section.note}</p>
                  )}
                  <CompareTable columns={packageColumns} rows={section.rows} />
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-[18px] border border-[#e6ebf5] bg-[#f8fbff] p-6">
              <h3 className="font-display text-[15px] font-bold text-[#0b1b3f]">
                3D interactive website — special features
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {threeDFeatures.map((feature) => (
                  <li key={feature} className="flex gap-2 text-[12.5px] leading-relaxed text-[#42506b]">
                    <CheckIcon className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#0f9d68]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[11.5px] leading-relaxed text-[#6b7794]">
                Up to three product models are included when suitable client-supplied 3D models are provided.
                360° product view, model creation, configurators and 3D e-commerce are charged separately.
              </p>
            </div>
          </div>
        </section>

        <section id="hosting" className="scroll-mt-[124px] bg-[#f5f8fd] py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionTitle
              eyebrow="Domain, hosting & support"
              title="Included services, renewals and maintenance"
              description="Domain and hosting are included only for the duration shown against each package. Renewals after that period are chargeable."
            />

            <CompareTable columns={packageColumns} rows={hostingRows} />

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 font-display text-[15px] font-bold text-[#0b1b3f]">Renewal charges</h3>
                <RateList items={renewalRates} />
              </div>
              <div>
                <h3 className="mb-3 font-display text-[15px] font-bold text-[#0b1b3f]">
                  Maintenance & change requests
                </h3>
                <RateList items={maintenanceRates} />
              </div>
            </div>

            <p className="mt-6 max-w-3xl text-[11.5px] leading-relaxed text-[#6b7794]">
              Hosting is provided on a shared plan with fair-use limits. High-traffic or high-storage sites may
              need a higher plan. Included bug-fix support covers errors in delivered work; new features,
              content updates and design changes are chargeable.
            </p>
          </div>
        </section>

        <section id="addons" className="scroll-mt-[124px] bg-white py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionTitle
              eyebrow="Add-on rate card"
              title="Extend any package"
              description="Indicative prices, exclusive of GST. Features already included in the E-commerce package are not charged again."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              {addOnGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-3 font-display text-[13.5px] font-bold text-[#0b1b3f]">{group.title}</h3>
                  <RateList items={group.items} />
                </div>
              ))}
            </div>

            <p className="mt-6 max-w-3xl text-[11.5px] leading-relaxed text-[#6b7794]">
              Third-party licenses, premium plugins and external service charges are billed separately.
            </p>
          </div>
        </section>

        <section id="terms" className="scroll-mt-[124px] bg-[#f5f8fd] py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionTitle
              eyebrow="Terms & conditions"
              title="How we work together"
              description="These terms apply to every package. The final approved quotation takes precedence for the agreed scope."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 font-display text-[15px] font-bold text-[#0b1b3f]">Payment structure</h3>
                <RateList items={paymentTerms} />
              </div>
              <div>
                <h3 className="mb-3 font-display text-[15px] font-bold text-[#0b1b3f]">Included revisions</h3>
                <RateList items={revisionTerms} />
              </div>
            </div>

            <p className="mt-6 max-w-3xl text-[11.5px] leading-relaxed text-[#6b7794]">
              The website goes live, or source files are released, only after full payment. Development starts
              after the advance payment and receipt of the client content.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {termsSections.map((section, index) => (
                <div key={section.title}>
                  <h3 className="font-display text-[13.5px] font-bold text-[#0b1b3f]">
                    <span className="mr-2 text-[#0b6bf2]">{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-[12.5px] leading-relaxed text-[#42506b]"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8d3e6]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#0b1b3f] py-14 text-white">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#22e0d5]/20 blur-[100px]" />
          </div>
          <div className="relative mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-[22px] font-bold sm:text-[26px]">
                Ready to book your package?
              </h2>
              <p className="mt-2 text-[13px] text-white/60">
                Christmas prices hold until 31 December 2026. Call {site.phonePrimary} or write to {site.email}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                  "Hi CustomerPilot, I want to book a website package from the Christmas offer.",
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b6bf2] to-[#18c2e0] px-5 py-3 font-display text-[12.5px] font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book on WhatsApp
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-display text-[12.5px] font-bold text-white/85 transition-colors hover:border-white/40 hover:text-white"
              >
                Call {site.phonePrimary}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <FloatingActions />
    </>
  );
}
