import { BookOpen, Feather, PenLine, ScrollText } from "lucide-react"

const milestones = [
  {
    id: "sumer",
    label: "Sumerian pictographs",
    detail: "Clay tokens and pictures",
    Icon: Feather,
  },
  {
    id: "proto",
    label: "Proto-cuneiform",
    detail: "Abstract symbols emerge",
    Icon: PenLine,
  },
  {
    id: "cuneiform",
    label: "Cuneiform",
    detail: "Wedge-shaped script",
    Icon: ScrollText,
  },
  {
    id: "schools",
    label: "Scribe schools",
    detail: "Formal education",
    Icon: BookOpen,
  },
]

export function TimelineBranch() {
  return (
    <div className="relative rounded-xl border-4 border-black bg-white p-6 shadow-brutal-lg">
      <div className="absolute inset-x-6 top-16 hidden h-20 md:block">
        <svg
          className="h-full w-full"
          viewBox="0 0 900 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 40 H260 C300 40 320 20 360 20 H540 C580 20 600 40 640 40 H880"
            stroke="#000000"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M360 20 V60"
            stroke="#000000"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="relative z-10 grid gap-4 md:grid-cols-4">
        {milestones.map(({ id, label, detail, Icon }, index) => (
          <div
            key={id}
            className="flex h-full flex-col gap-3 rounded-lg border-4 border-black bg-[#ffed00] p-4 shadow-brutal"
            style={{
              background:
                index % 2 === 0 ? "#ffed00" : "#44a7ff",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Icon className="h-6 w-6" />
            </div>
            <div className="text-lg font-black">{label}</div>
            <p className="text-sm font-semibold">{detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
