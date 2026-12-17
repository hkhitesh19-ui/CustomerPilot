export function SectionHeading({
  title,
  tone = "dark",
  className = "",
}: {
  title: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <h2
        className={`font-display text-[26px] font-bold tracking-tight sm:text-[32px] ${
          tone === "light" ? "text-white" : "text-[#111]"
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-4 block h-[3px] w-[140px] sm:w-[170px] ${
          tone === "light" ? "bg-white/70" : "bg-[#111]"
        }`}
        style={{ marginInline: "auto" }}
      />
    </div>
  );
}
