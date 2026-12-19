import { CheckIcon } from "../Icons";

function Cell({ value }: { value: string }) {
  if (value === "Yes") {
    return <CheckIcon className="mx-auto h-4 w-4 text-[#0f9d68]" />;
  }
  if (value === "No") {
    return <span className="text-[#c3cbd9]">—</span>;
  }
  if (value === "Add-on") {
    return (
      <span className="inline-flex rounded-full bg-[#fff3e0] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#a96500]">
        Add-on
      </span>
    );
  }
  return <span className="text-[12px] leading-snug text-[#42506b]">{value}</span>;
}

export function CompareTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: { feature: string; values: string[] }[];
}) {
  return (
    <div className="overflow-x-auto rounded-[18px] border border-[#e6ebf5] bg-white shadow-[0_18px_40px_-34px_rgba(11,27,63,0.6)]">
      <table className="w-full min-w-[780px] border-collapse text-left">
        <thead>
          <tr className="bg-[#f6f8fd]">
            <th className="sticky left-0 z-10 bg-[#f6f8fd] px-4 py-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#5a6784]">
              Feature
            </th>
            {columns.map((column) => (
              <th
                key={column}
                className="px-3 py-3 text-center font-display text-[11.5px] font-bold text-[#0b1b3f]"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.feature} className={index % 2 === 1 ? "bg-[#fbfcfe]" : "bg-white"}>
              <td className="sticky left-0 z-10 border-t border-[#eef2f9] bg-inherit px-4 py-3 text-[12.5px] font-medium text-[#0b1b3f]">
                {row.feature}
              </td>
              {row.values.map((value, cellIndex) => (
                <td
                  key={`${row.feature}-${cellIndex}`}
                  className="border-t border-[#eef2f9] px-3 py-3 text-center align-middle"
                >
                  <Cell value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
