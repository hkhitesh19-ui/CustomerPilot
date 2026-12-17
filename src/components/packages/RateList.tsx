export function RateList({ items }: { items: { label: string; price: string }[] }) {
  return (
    <ul className="divide-y divide-[#eef2f9] overflow-hidden rounded-[18px] border border-[#e6ebf5] bg-white shadow-[0_18px_40px_-34px_rgba(11,27,63,0.6)]">
      {items.map((item) => (
        <li key={item.label} className="flex items-start justify-between gap-5 px-4 py-3">
          <span className="text-[12.5px] leading-relaxed text-[#42506b]">{item.label}</span>
          <span className="shrink-0 font-display text-[12.5px] font-bold text-[#0b1b3f]">{item.price}</span>
        </li>
      ))}
    </ul>
  );
}
