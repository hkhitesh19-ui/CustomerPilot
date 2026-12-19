import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="bg-[#0d1735] py-14">
      <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-10 px-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-[42px] font-normal leading-none text-white sm:text-[54px]">
              {stat.value}
              <span className="text-[#9fb3d9]">{stat.suffix}</span>
            </p>
            <p className="mt-3 text-[15px] text-[#b9c6e2] sm:text-[18px]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
