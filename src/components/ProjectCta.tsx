import { projectCta } from "@/lib/content";

export function ProjectCta() {
  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#0a1a2b] bg-cover bg-center py-24 text-center"
      style={{ backgroundImage: "url(/images/circuit.jpg)" }}
    >
      <div className="absolute inset-0 bg-[#071523]/72" />

      <div className="relative mx-auto max-w-[900px] px-4">
        <h2 className="font-display text-[28px] font-bold leading-tight text-white sm:text-[42px]">
          {projectCta.heading}
        </h2>
        <a
          href="/#contact"
          className="mt-8 inline-flex items-center justify-center rounded-[4px] bg-white px-8 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1b1b1b] transition-transform hover:-translate-y-0.5"
        >
          {projectCta.button}
        </a>
      </div>
    </section>
  );
}
