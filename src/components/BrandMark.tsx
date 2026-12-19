import { site } from "@/lib/content";

type BrandMarkProps = {
  variant?: "header" | "footer" | "compact";
  onDark?: boolean;
};

const sizes = {
  header: { mark: "h-10 w-10 sm:h-11 sm:w-11", word: "text-[22px] sm:text-[25px]", tag: "hidden text-[8px] tracking-[0.16em] sm:block" },
  footer: { mark: "h-12 w-12", word: "text-[27px]", tag: "whitespace-nowrap text-[8px] tracking-[0.12em]" },
  compact: { mark: "h-9 w-9", word: "text-[21px]", tag: "hidden" },
};

export function BrandMark({ variant = "header", onDark = false }: BrandMarkProps) {
  const size = sizes[variant];
  const gradientId = `cp-mark-${variant}`;

  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 120 120" className={`${size.mark} shrink-0`} aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="24" y1="24" x2="98" y2="102" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#2FE8D8" />
            <stop offset="0.45" stopColor="#12B6E9" />
            <stop offset="1" stopColor="#0B6BF2" />
          </linearGradient>
        </defs>
        <path
          d="M48.7 39.3A18 18 0 1 0 48.7 64.7C56 58 64 46 71.3 39.3A18 18 0 1 1 71.3 64.7C64 58 56 46 48.7 39.3Z"
          stroke={`url(#${gradientId})`}
          strokeWidth="13.5"
          strokeLinejoin="round"
          fill="none"
        />
        <path d="M56 56h14v32l-14 11V56Z" fill={`url(#${gradientId})`} />
      </svg>

      <span className="leading-none">
        <span className={`block font-display font-extrabold tracking-[-0.03em] ${size.word}`}>
          <span className={onDark ? "text-white" : "text-[#0b1b3f]"}>Customer</span>
          <span className="bg-gradient-to-r from-[#22e0d5] via-[#12b6e9] to-[#0b6bf2] bg-clip-text text-transparent">
            Pilot
          </span>
        </span>
        <span
          className={`mt-1.5 block font-display font-semibold uppercase ${size.tag} ${
            onDark ? "text-white/55" : "text-[#4b5a7a]"
          }`}
        >
          {site.tagline}
        </span>
      </span>
    </span>
  );
}
