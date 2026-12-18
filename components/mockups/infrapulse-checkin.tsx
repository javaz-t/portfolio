import { PhoneFrame, StatusBar } from "./frames";

const landmarks: Array<[number, number]> = [
  [43.5, 39.5],
  [56.5, 39.5],
  [50, 45.5],
  [45, 51],
  [50, 52.5],
  [55, 51],
  [38, 44],
  [62, 44],
];

function Check({ children }: { children: string }) {
  return (
    <li className="flex items-center gap-2 rounded-xl bg-white px-2.5 py-2 text-[11.5px] font-medium shadow-[0_1px_0_rgb(15_23_42/0.04)]">
      <span className="grid size-[18px] place-items-center rounded-full bg-[#dcfce7] text-[10px] font-bold text-[#15803d]">
        ✓
      </span>
      {children}
    </li>
  );
}

/** InfraPulse field app: face + GPS verified attendance, working offline. */
export function InfraPulseCheckIn({ className }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="flex h-full flex-col gap-3 bg-[#f3f6fb] px-4 pt-[50px] pb-4">
        <StatusBar />

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[13px] font-bold tracking-tight">
            <span className="grid size-6 place-items-center rounded-[7px] bg-linear-135 from-accent to-flutter text-[9px] font-extrabold text-accent-ink">
              IP
            </span>
            InfraPulse
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-[#fef3c7] px-2 py-1 text-[9.5px] font-semibold text-[#92400e]">
            <span className="size-1.5 animate-blink rounded-full bg-[#f59e0b]" />
            Offline · 3 queued
          </span>
        </div>

        <div>
          <p className="text-[10.5px] font-medium text-[#536175]">Site 07 · Tower B · Day shift</p>
          <p className="text-[17px] font-bold tracking-tight">Mark attendance</p>
        </div>

        <div className="relative mx-auto my-0.5 grid size-[180px] place-items-center">
          <span className="absolute top-0 left-0 size-6 rounded-tl-[12px] border-t-[3px] border-l-[3px] border-accent-strong" />
          <span className="absolute top-0 right-0 size-6 rounded-tr-[12px] border-t-[3px] border-r-[3px] border-accent-strong" />
          <span className="absolute bottom-0 left-0 size-6 rounded-bl-[12px] border-b-[3px] border-l-[3px] border-accent-strong" />
          <span className="absolute right-0 bottom-0 size-6 rounded-br-[12px] border-r-[3px] border-b-[3px] border-accent-strong" />
          <div className="relative size-[152px] overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_38%,#e6f5fd,#cfe5f6)]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
              <circle cx="50" cy="44" r="17" fill="#a7d1ea" />
              <path d="M18 100c0-20 14-31 32-31s32 11 32 31z" fill="#a7d1ea" />
              <path
                d="M38 44 43.5 39.5 50 45.5 56.5 39.5 62 44M43.5 39.5 45 51 50 52.5 55 51 56.5 39.5M50 45.5 50 52.5M38 44 45 51M62 44 55 51"
                fill="none"
                stroke="#0277bd"
                strokeOpacity=".35"
                strokeWidth=".6"
              />
              {landmarks.map(([cx, cy]) => (
                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.25" fill="#0277bd" />
              ))}
            </svg>
            <span className="scan-line" />
          </div>
        </div>

        <ul className="grid gap-2">
          <Check>Face matched on-device</Check>
          <Check>Inside site geofence · 18 m</Check>
        </ul>

        <div className="mt-auto rounded-[14px] bg-linear-to-b from-[#1976d2] to-[#0d47a1] py-3 text-center text-[13px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(21_101_192/0.8)]">
          Check in · 08:52 AM
        </div>
      </div>
    </PhoneFrame>
  );
}
