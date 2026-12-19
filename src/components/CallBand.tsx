import { callBand } from "@/lib/content";

export function CallBand() {
  return (
    <section className="bg-black py-16 text-center text-white">
      <div className="mx-auto max-w-[1000px] px-4">
        <h2 className="font-display text-[22px] font-semibold leading-snug sm:text-[30px]">
          {callBand.heading}
        </h2>
        <span className="mx-auto mt-5 block h-[2px] w-[420px] max-w-full bg-white/70" />
        <p className="mt-6 font-display text-[18px] font-medium tracking-wide sm:text-[26px]">
          {callBand.phones.join(", ")}
        </p>
        <a
          href={`mailto:${callBand.email}`}
          className="mt-3 block font-display text-[18px] font-medium tracking-wide underline-offset-4 hover:underline sm:text-[26px]"
        >
          {callBand.email}
        </a>
      </div>
    </section>
  );
}
