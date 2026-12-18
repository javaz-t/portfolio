import { BrowserFrame } from "./frames";

const kpis = [
  { label: "Present today", value: "1,812" },
  { label: "Fuel issued", value: "1,240 L" },
  { label: "Pending", value: "12" },
];

const requests = [
  { mark: "F", tone: "bg-[#fef3c7] text-[#b45309]", title: "Fuel request", meta: "Site 04 · 120 L diesel · JCB-07" },
  { mark: "M", tone: "bg-[#e0f2fe] text-[#0369a1]", title: "Material indent", meta: "Site 11 · 40 bags cement" },
  { mark: "W", tone: "bg-[#ede9fe] text-[#6d28d9]", title: "Weighbridge slip", meta: "Site 02 · 18.4 t aggregate", done: true },
  { mark: "S", tone: "bg-[#dcfce7] text-[#15803d]", title: "Salary advance", meta: "Site 07 · Crew lead" },
];

/** InfraPulse web portal: role-based approvals for managers. */
export function InfraPulsePortal() {
  return (
    <BrowserFrame url="InfraPulse · Web portal">
      <div className="@container grid min-h-[330px] grid-cols-[46px_1fr] bg-[#f5f7fb]">
        <nav className="flex flex-col items-center gap-3 bg-[#0f1b33] py-3.5">
          <span className="mb-1 grid size-7 place-items-center rounded-lg bg-linear-135 from-accent to-flutter text-[9px] font-extrabold text-accent-ink">
            IP
          </span>
          <span className="size-[18px] rounded-[5px] bg-accent" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="size-[18px] rounded-[5px] bg-white/15" />
          ))}
        </nav>

        <div className="flex min-w-0 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9.5px] font-semibold tracking-[0.08em] text-[#6b7a93] uppercase">Approvals</p>
              <p className="text-[15px] font-bold tracking-tight">Pending requests</p>
            </div>
            <span className="rounded-full bg-[#e0f2fe] px-2.5 py-1 text-[10px] font-semibold text-[#0369a1]">
              Project Manager
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-[10px] border border-[#e3e9f2] bg-white px-2.5 py-2">
                <p className="truncate text-[9.5px] text-[#6b7a93]">{kpi.label}</p>
                <p className="text-[15px] font-bold tracking-tight">{kpi.value}</p>
              </div>
            ))}
          </div>

          <ul className="grid gap-1.5">
            {requests.map((req) => (
              <li
                key={req.title}
                className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-2.5 rounded-[10px] border border-[#e3e9f2] bg-white px-2.5 py-2"
              >
                <span className={`grid size-7 place-items-center rounded-lg text-[11px] font-bold ${req.tone}`}>
                  {req.mark}
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold">{req.title}</span>
                  <span className="block truncate text-[10.5px] text-[#6b7a93]">{req.meta}</span>
                </span>
                {req.done ? (
                  <span className="rounded-md bg-[#dcfce7] px-2 py-1 text-[10px] font-semibold text-[#15803d]">
                    Approved ✓
                  </span>
                ) : (
                  <span className="flex gap-1.5">
                    <span className="rounded-md bg-[#1e88e5] px-2 py-1 text-[10px] font-semibold text-white">Approve</span>
                    <span className="rounded-md border border-[#e3e9f2] px-2 py-1 text-[10px] font-semibold text-[#475569] @max-[360px]:hidden">
                      Reject
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </BrowserFrame>
  );
}
