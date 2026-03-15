import { TimelineBranch } from "@/components/TimelineBranch"
import { Button } from "@/components/ui/button"

export function App() {
  return (
    <div className="min-h-svh bg-[#f8f24a] text-black">
      <header className="border-b-6 border-black bg-white shadow-brutal">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-md border-4 border-black bg-[#44a7ff] px-3 py-1 text-sm font-black uppercase tracking-widest shadow-brutal">
              Hiso OS
            </div>
            <div className="rounded-md border-4 border-black bg-[#ffed00] px-3 py-1 text-sm font-black shadow-brutal">
              History Lab
            </div>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm font-bold">
            {["Explore", "Chronicles", "Quests", "Archive"].map((item) => (
              <span
                key={item}
                className="rounded-md border-4 border-black bg-white px-3 py-1 shadow-brutal"
              >
                {item}
              </span>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-10">
        <section className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border-6 border-black bg-[#44a7ff] p-8 shadow-brutal-xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border-4 border-black bg-white px-4 py-1 text-xs font-black uppercase tracking-[0.2em] shadow-brutal">
              Interactive History Education
            </p>
            <h1 className="text-4xl font-black uppercase tracking-tight md:text-6xl">
              Hiso: History, Reimagined
            </h1>
            <p className="mt-4 max-w-xl text-base font-semibold md:text-lg">
              A neo-brutalist playground for time travelers. Build timelines,
              unlock historical branches, and watch ideas collide across
              millennia.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button className="border-4 border-black bg-white text-black shadow-brutal hover:bg-[#ffed00]">
                Start a Journey
              </Button>
              <Button
                variant="outline"
                className="border-4 border-black bg-transparent text-black shadow-brutal hover:bg-white"
              >
                View Curriculum
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border-6 border-black bg-white p-6 shadow-brutal-xl">
            <div className="flex items-center justify-between">
              <div className="text-sm font-black uppercase tracking-widest">
                Session Window
              </div>
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-black bg-[#ffed00]" />
                <span className="h-3 w-3 rounded-full border-2 border-black bg-[#44a7ff]" />
                <span className="h-3 w-3 rounded-full border-2 border-black bg-white" />
              </div>
            </div>
            <div className="mt-4 rounded-lg border-4 border-black bg-[#f8f24a] p-4 shadow-brutal">
              <p className="text-sm font-semibold uppercase tracking-wide">
                Today&apos;s Quest
              </p>
              <p className="mt-2 text-2xl font-black">Birth of Writing</p>
              <p className="mt-2 text-sm font-semibold">
                Trace the river from Sumerian pictographs to the first cuneiform
                classrooms.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border-6 border-black bg-white p-6 shadow-brutal-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight">
                River of Writing
              </h2>
              <p className="text-sm font-semibold">
                Scroll sideways to follow the branching evolution of script.
              </p>
            </div>
            <div className="rounded-md border-4 border-black bg-[#ffed00] px-3 py-1 text-xs font-black uppercase shadow-brutal">
              Horizontal Scroll
            </div>
          </div>

          <div className="mt-6 overflow-x-auto pb-4">
            <div className="min-w-[840px]">
              <TimelineBranch />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
