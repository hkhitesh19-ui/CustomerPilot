import { plans, site } from "@/lib/content";
import { ArrowRightIcon, CheckIcon, SparkleIcon, WhatsAppIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export function Plans() {
  return (
    <section id="plans" className="relative scroll-mt-[124px] overflow-hidden bg-[#f5f8fd] py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-16 h-[360px] w-[360px] rounded-full bg-[#0b6bf2]/8 blur-[90px]" />
        <div className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#22e0d5]/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4">
        <div className="mx-auto mb-9 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-[#0b6bf2]/15 bg-white px-5 py-2.5 shadow-[0_16px_35px_-28px_rgba(11,27,63,0.8)]">
          <SparkleIcon className="h-4 w-4 text-[#0b6bf2]" />
          <span className="font-display text-[12.5px] font-bold text-[#0b1b3f]">{plans.offerTitle}</span>
          <span className="hidden h-3 w-px bg-[#dde4f0] sm:block" />
          <span className="text-[11.5px] font-medium text-[#5a6784]">{plans.offerWindow}</span>
        </div>

        <SectionHeading title={plans.heading} className="mb-11" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.items.map((plan) => {
            const save = plan.regular - plan.offer;
            const highlighted = plan.badge === "Most popular";
            const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
              `Hi CustomerPilot, I want to book the ${plan.name} package at ${inr(plan.offer)} (Christmas offer).`,
            )}`;

            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-[22px] border bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${
                  highlighted
                    ? "border-[#0b6bf2]/30 shadow-[0_30px_60px_-32px_rgba(11,107,242,0.6)]"
                    : "border-[#e6ebf5] shadow-[0_20px_45px_-34px_rgba(11,27,63,0.7)] hover:shadow-[0_26px_55px_-30px_rgba(11,27,63,0.5)]"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-6 rounded-full px-3 py-1 font-display text-[9.5px] font-bold uppercase tracking-[0.12em] text-white ${
                      highlighted
                        ? "bg-gradient-to-r from-[#0b6bf2] to-[#18c2e0]"
                        : "bg-[#0b1b3f]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <h3 className="font-display text-[17px] font-bold text-[#0b1b3f]">{plan.name}</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-[#6b7794]">{plan.bestFor}</p>

                <div className="mt-4 flex items-end gap-2">
                  <span className="font-display text-[30px] font-extrabold leading-none tracking-tight text-[#0b1b3f]">
                    {inr(plan.offer)}
                  </span>
                  <span className="pb-1 text-[13px] font-medium text-[#9aa4ba] line-through">
                    {inr(plan.regular)}
                  </span>
                </div>
                <span className="mt-2.5 inline-flex w-fit items-center rounded-full bg-[#e9f9f1] px-2.5 py-1 text-[10.5px] font-bold text-[#0f9d68]">
                  Save {inr(save)}
                </span>

                <ul className="mt-5 space-y-2.5 border-t border-[#eef2f9] pt-5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-[12.5px] leading-relaxed text-[#42506b]">
                      <CheckIcon className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#0b6bf2]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <p className="mb-3 text-[10.5px] leading-relaxed text-[#8a95ad]">
                    {plan.delivery} · {plan.payment}
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-[12.5px] font-bold transition-all ${
                      highlighted
                        ? "bg-gradient-to-r from-[#0b6bf2] to-[#18c2e0] text-white shadow-[0_16px_30px_-18px_rgba(11,107,242,0.95)] hover:-translate-y-0.5"
                        : "border border-[#0b1b3f]/12 bg-white text-[#0b1b3f] hover:border-[#0b6bf2]/40 hover:text-[#0b6bf2]"
                    }`}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Book this package
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="/packages#compare"
            className="inline-flex items-center gap-2 rounded-full border border-[#0b1b3f]/12 bg-white px-5 py-2.5 font-display text-[12px] font-bold text-[#0b1b3f] transition-colors hover:border-[#0b6bf2]/40 hover:text-[#0b6bf2]"
          >
            Compare all features
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mx-auto mt-7 max-w-3xl text-center text-[11.5px] leading-relaxed text-[#6b7794]">
          {plans.gstNote}
        </p>
        <p className="mx-auto mt-2 max-w-3xl text-center text-[10.5px] leading-relaxed text-[#93a0b8]">
          {plans.footnote}
        </p>
      </div>
    </section>
  );
}
