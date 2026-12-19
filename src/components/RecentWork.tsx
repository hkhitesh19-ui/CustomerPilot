import { recentWork } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function RecentWork() {
  return (
    <section id="services" className="bg-white py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionHeading title={recentWork.heading} className="mb-10" />
      </div>

      <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 pb-4">
        {recentWork.phones.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Recent client website ${index + 1}`}
            loading="lazy"
            className="h-[300px] w-auto shrink-0 sm:h-[360px]"
          />
        ))}
      </div>

      <div className="no-scrollbar mt-8 flex gap-5 overflow-x-auto px-4 pb-4">
        {recentWork.laptops.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Recent client website preview ${index + 1}`}
            loading="lazy"
            className="h-[200px] w-auto shrink-0 sm:h-[270px]"
          />
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-[1200px] gap-6 px-4 sm:grid-cols-3">
        {recentWork.cards.map((card) => (
          <article key={card.title} className="overflow-hidden bg-white shadow-[0_18px_40px_-30px_rgba(11,20,48,0.6)]">
            <img
              src={card.image}
              alt={card.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="bg-[#1d4ed8] py-3 text-center font-display text-[17px] font-medium text-white">
              {card.title}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
