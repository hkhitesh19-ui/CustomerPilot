import { customers } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function Customers() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionHeading title={customers.heading} className="mb-10" />

        <div className="grid grid-cols-3 items-center gap-x-5 gap-y-7 sm:grid-cols-5 lg:grid-cols-8">
          {customers.logos.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Client brand ${index + 1}`}
              loading="lazy"
              className="mx-auto h-10 w-full max-w-[130px] object-contain sm:h-12"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
