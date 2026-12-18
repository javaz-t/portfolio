import type { CSSProperties } from "react";
import { BrowserFrame } from "./frames";

const projection = [
  { year: "Y1", height: 34 },
  { year: "Y2", height: 47 },
  { year: "Y3", height: 60 },
  { year: "Y4", height: 76 },
  { year: "Y5", height: 94 },
];

function Slider({ label, value, fill }: { label: string; value: string; fill: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex justify-between text-[10.5px] text-[#64748b]">
        {label}
        <b className="font-semibold text-[#0e1726]">{value}</b>
      </span>
      <span className="relative h-[5px] rounded-full bg-[#e2e8f0]">
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-[#10b981] to-[#059669]"
          style={{ width: `${fill}%` }}
        />
        <span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#059669] bg-white"
          style={{ left: `${fill}%` }}
        />
      </span>
    </div>
  );
}

/** Savingz Drops: investor ROI calculator with projected returns. */
export function SavingzRoi() {
  return (
    <BrowserFrame url="drops.savingz.in">
      <div className="grid min-h-[300px] gap-3 bg-[#f7f8fc] p-4 sm:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-3 rounded-xl border border-[#e6eaf2] bg-white p-3.5">
          <div>
            <p className="text-[9.5px] font-semibold tracking-[0.08em] text-[#6b7a93] uppercase">ROI calculator</p>
            <p className="text-[14px] font-bold tracking-tight">Plan your investment</p>
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#f1f5f9] p-1 text-center text-[10px] font-semibold text-[#64748b]">
            <span className="rounded-md bg-white py-1 text-[#0e1726] shadow-[0_1px_2px_rgb(15_23_42/0.08)]">Villa</span>
            <span className="py-1">Plot</span>
            <span className="py-1">Farmland</span>
          </div>
          <Slider label="Investment" value="₹5,00,000" fill={45} />
          <Slider label="Holding period" value="5 years" fill={62} />
          <div className="mt-auto flex items-center gap-2 rounded-lg bg-[#dcfce7] px-2.5 py-2 text-[10.5px] font-semibold text-[#15803d]">
            <span className="grid size-4 place-items-center rounded-full bg-[#15803d] text-[8px] text-white">✓</span>
            KYC verified · Documents uploaded
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-[#e6eaf2] bg-white p-3.5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] text-[#6b7a93]">Projected value at Y5</p>
              <p className="text-[22px] leading-tight font-bold tracking-tight">₹7.1L</p>
            </div>
            <span className="rounded-md bg-[#dcfce7] px-1.5 py-0.5 text-[10px] font-bold text-[#15803d]">+42%</span>
          </div>
          <div className="flex h-[118px] items-end gap-2 border-b border-[#e6eaf2] pt-1.5">
            {projection.map((bar, i) => (
              <span
                key={bar.year}
                className="bar-grow flex-1 rounded-t-md rounded-b-[2px] bg-linear-to-b from-[#34d399] to-[#059669]"
                style={{ height: `${bar.height}%`, opacity: 0.5 + i * 0.125, "--i": i } as CSSProperties}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {projection.map((bar) => (
              <span key={bar.year} className="flex-1 text-center text-[9.5px] text-[#94a3b8]">
                {bar.year}
              </span>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}
