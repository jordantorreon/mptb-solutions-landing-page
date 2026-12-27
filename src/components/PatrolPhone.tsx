import { ChevronRight, CloudUpload, Nfc, QrCode } from "lucide-react";

// An illustration of the One Patrol guard app's home screen, with sample data.
const checkpoints = [
  { code: "A1", name: "Main Lobby", place: "Ground Floor · Entrance", status: "Secure", tone: "bg-[#e1f7ed] text-[#0f6b43]", icon: ChevronRight },
  { code: "A2", name: "Loading Bay", place: "Ground Floor · Rear", status: "Issue Found", tone: "bg-[#fbe9e7] text-[#b2352c]", icon: ChevronRight },
  { code: "B1", name: "Parking Level 1", place: "Basement · North", status: "Pending Sync", tone: "bg-[#fbf0da] text-[#805600]", icon: CloudUpload },
  { code: "B2", name: "Generator Room", place: "Basement · South", status: "To Inspect", tone: "bg-[#eef0f4] text-[#4b5563]", icon: Nfc },
  { code: "C1", name: "Roof Deck", place: "5th Floor · Exterior", status: "To Inspect", tone: "bg-[#eef0f4] text-[#4b5563]", icon: QrCode },
];

export function PatrolPhone() {
  return (
    <div
      role="img"
      aria-label="Illustration of the One Patrol app: a patrol round with three of five checkpoints inspected and a status for each checkpoint"
      className="mx-auto w-full max-w-[340px] rounded-[2.75rem] bg-ink p-2.5 shadow-2xl shadow-ink/25"
    >
      <div aria-hidden className="overflow-hidden rounded-[2.2rem] bg-[#f2f5fb] pb-6 text-ink">
        <div className="bg-white px-5 pt-9 pb-5">
          <p className="text-sm text-ink/70">Roving Guard</p>
          <p className="text-2xl font-bold tracking-tight">Juan Dela Cruz</p>
          <div className="mt-4 flex items-center justify-between text-sm font-semibold">
            Patrol Round 3
            <span className="rounded-full bg-[#eef1fe] px-2.5 py-1 text-xs text-[#3358e8] tabular-nums">
              42:10 left
            </span>
          </div>
          <div className="mt-3 flex justify-between text-sm">
            <span className="text-ink/70">Checkpoints inspected</span>
            <span className="font-semibold text-[#3358e8]">3 of 5</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6e9f2]">
            <div className="h-full w-3/5 rounded-full bg-[#3358e8]" />
          </div>
        </div>
        <p className="px-4 pt-5 pb-3 font-bold">Checkpoints to Inspect</p>
        <div className="space-y-2.5 px-4">
          {checkpoints.map(({ code, name, place, status, tone, icon: Icon }) => (
            <div key={code} className="flex items-center gap-3 rounded-xl bg-white p-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-[#eef1fe] text-sm font-semibold text-[#3358e8]">
                {code}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{name}</span>
                <span className="block truncate text-xs text-ink/70">{place}</span>
              </span>
              <span className="flex flex-col items-end gap-1.5">
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${tone}`}>
                  {status}
                </span>
                <Icon className="size-4 text-ink/50" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
