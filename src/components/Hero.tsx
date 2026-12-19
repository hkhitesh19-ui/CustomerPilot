"use client";

import { useEffect, useState } from "react";
import { hero } from "@/lib/content";

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((value) => (value + 1) % hero.slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative bg-[#eef4ff]">
      <h1 className="sr-only">Professional Website Development by CustomerPilot</h1>

      <div className="relative aspect-[750/900] w-full overflow-hidden md:aspect-[1600/667]">
        {hero.slides.map((slide, index) => (
          <div
            key={slide.desktop}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={index !== active}
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={slide.mobile} />
              <img
                src={slide.desktop}
                alt={index === 0 ? slide.alt : ""}
                className="h-full w-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </picture>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 bg-white py-4">
        {hero.slides.map((slide, index) => (
          <button
            key={slide.desktop}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={index === active}
            className={`h-2 rounded-full transition-all ${
              index === active ? "w-7 bg-[#2257d6]" : "w-2 bg-[#2257d6]/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
