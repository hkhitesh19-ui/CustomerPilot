import { process } from "@/lib/content";

export function Process() {
  return (
    <section className="bg-lav py-14">
      <div className="mx-auto grid max-w-[900px] grid-cols-2 gap-x-8 gap-y-8 px-4 sm:grid-cols-4">
        {process.steps.map((step, index) => (
          <div key={step}>
            <p className="bg-gradient-to-b from-brand to-[#b23a8a] bg-clip-text font-display text-[34px] font-bold leading-none text-transparent sm:text-[40px]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-1.5 font-display text-[16px] font-bold text-[#1c3fa8]">{step}</p>
            <span className="mt-2.5 block h-[2px] w-full max-w-[170px] bg-[#1c3fa8]/40" />
          </div>
        ))}
      </div>
    </section>
  );
}
