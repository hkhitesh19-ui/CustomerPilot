import Image from "next/image";
import { about, intro } from "@/lib/content";
import { CheckIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-[#f3f4f5] pb-20 pt-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionHeading title={intro.heading} className="mb-14" />

        <div className="relative lg:min-h-[430px]">
          <div className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[430px] lg:w-[62%]">
            <Image
              src="/images/oto/about-team.webp"
              alt="CustomerPilot team planning a website project"
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover"
              priority={false}
            />
          </div>

          <div className="relative z-10 mt-[-40px] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(11,20,48,0.45)] sm:p-10 lg:absolute lg:right-0 lg:top-[52px] lg:mt-0 lg:w-[52%]">
            <h3 className="font-display text-[30px] font-extrabold tracking-tight text-[#111] sm:text-[36px]">
              {about.heading}
            </h3>
            <div className="mt-4 space-y-4 text-[14.5px] leading-relaxed text-[#6b7280]">
              {about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-5 space-y-2.5">
              {about.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-[14px] text-[#3d4658]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
