import { cn } from "@/lib/utils";
import { PhoneFrame, StatusBar } from "./frames";

type CellState = "booked" | "start" | "range" | "end";
type Cell = { day: number; price: string; peak: boolean; state?: CellState } | null;

const states: Record<number, CellState> = { 3: "booked", 4: "booked", 5: "booked", 13: "start", 14: "range", 15: "end" };

// A month that starts on Sunday, with weekend and long-weekend (15 Aug) pricing.
function buildMonth(): Cell[] {
  const cells: Cell[] = [];
  for (let day = 1; day <= 31; day++) {
    const weekday = (day - 1) % 7; // 0 = Sun
    const peak = day === 14 || day === 15;
    const price = peak ? "13.5k" : weekday === 5 || weekday === 6 ? "11.9k" : weekday === 0 ? "9.6k" : "8.4k";
    cells.push({ day, price, peak, state: states[day] });
  }
  while (cells.length % 7) cells.push(null);
  return cells;
}

const month = buildMonth();

/** Spacez booking app: multi-date picker with dynamic pricing and Razorpay checkout. */
export function SpacezCalendar() {
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col gap-2.5 bg-[#fbf8f3] px-3.5 pt-[50px] pb-3.5">
        <StatusBar />

        <div className="flex items-center gap-2.5 rounded-2xl bg-white p-2 shadow-[0_1px_0_rgb(15_23_42/0.05)]">
          <span className="size-12 shrink-0 rounded-[11px] bg-[linear-gradient(180deg,#bae6fd_0_42%,#4ade80_42%_56%,#22d3ee_56%_100%)]" />
          <span className="min-w-0">
            <span className="block text-[12.5px] font-bold">Pool Villa · 4 BHK</span>
            <span className="block text-[10.5px] text-[#7c8597]">Sleeps 10 · Private pool</span>
          </span>
        </div>

        <div className="flex items-center justify-between px-0.5">
          <span className="text-[13px] font-bold">August</span>
          <span className="text-[13px] font-semibold tracking-[6px] text-[#94a3b8]">‹ ›</span>
        </div>

        <div className="grid grid-cols-7 text-center text-[9.5px] font-semibold text-[#94a3b8]">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>

        <div className="isolate grid grid-cols-7 gap-y-1">
          {month.map((cell, i) =>
            cell ? (
              <span
                key={i}
                className={cn(
                  "relative flex h-[34px] flex-col items-center justify-center text-[11.5px] font-semibold",
                  cell.state === "booked" && "text-[#cbd5e1] line-through",
                  cell.state === "range" && "bg-[#dbeafe]",
                  (cell.state === "start" || cell.state === "end") &&
                    "rounded-[10px] bg-[#0b2a5b] text-white before:absolute before:inset-y-0 before:-z-10 before:bg-[#dbeafe]",
                  cell.state === "start" && "before:right-0 before:left-1/2",
                  cell.state === "end" && "before:right-1/2 before:left-0",
                )}
              >
                {cell.day}
                <span
                  className={cn(
                    "text-[7.5px] font-semibold tracking-tight no-underline",
                    cell.state === "booked"
                      ? "text-[#cbd5e1]"
                      : cell.state === "start" || cell.state === "end"
                        ? "text-[#bfdbfe]"
                        : cell.peak
                          ? "text-[#ea580c]"
                          : "text-[#16a34a]",
                  )}
                >
                  {cell.state === "booked" ? "—" : cell.price}
                </span>
              </span>
            ) : (
              <span key={i} />
            ),
          )}
        </div>

        <div className="flex items-center gap-3 px-0.5 text-[9.5px] text-[#7c8597]">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#ea580c]" /> Long-weekend pricing
          </span>
          <span className="flex items-center gap-1">
            <span className="h-px w-2 bg-[#cbd5e1]" /> Booked
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 rounded-2xl bg-white py-2.5 pr-2.5 pl-3.5 shadow-[0_10px_30px_-12px_rgb(15_23_42/0.2)]">
          <span>
            <span className="block text-[10px] whitespace-nowrap text-[#7c8597]">13–15 Aug · 2 nights</span>
            <span className="block text-[16px] font-bold tracking-tight">₹25,400</span>
          </span>
          <span className="rounded-[11px] bg-[#072654] px-2.5 py-2.5 text-[10.5px] font-semibold whitespace-nowrap text-white">
            Pay with Razorpay
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}
