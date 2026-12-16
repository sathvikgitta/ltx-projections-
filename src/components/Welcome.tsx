"use client";

interface WelcomeProps {
  taskName: string;
  setTaskName: (v: string) => void;
  mode: "tlx" | "rtl";
  setMode: (m: "tlx" | "rtl") => void;
  onStart: () => void;
}

export default function Welcome({
  taskName,
  setTaskName,
  mode,
  setMode,
  onStart,
}: WelcomeProps) {
  return (
    <section className="mx-auto w-full max-w-3xl">
      {/* Hero */}
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3D91]/30 via-white/[0.03] to-[#FC3D21]/10 p-7 sm:p-10">
        <div className="flex items-center gap-3 text-[#FC3D21]">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FC3D21]/15 text-lg font-bold">
            N
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em]">
            NASA-TLX &middot; Task Load Index
          </span>
        </div>
        <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
          Measure your mental workload.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          The NASA Task Load Index is the most widely used subjective
          workload assessment instrument. It captures perceived workload
          across six dimensions and produces a single 0&ndash;100 score. This
          is a faithful, interactive mirror of the original paper-based scale.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            {
              n: "6",
              label: "Subscales",
              sub: "Mental, Physical, Temporal, Performance, Effort, Frustration",
            },
            {
              n: "15",
              label: "Pairwise comparisons",
              sub: "Used to weight each subscale",
            },
            {
              n: "0\u2013100",
              label: "Overall score",
              sub: "Weighted or raw (RTLX)",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="text-2xl font-bold text-white">{stat.n}</div>
              <div className="mt-1 text-sm font-medium text-zinc-200">
                {stat.label}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-zinc-500">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Setup */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7">
        <h2 className="text-lg font-semibold text-white">Before you begin</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Optionally name the task you are assessing, then choose a scoring
          method.
        </p>

        <label className="mt-5 block">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Task name (optional)
          </span>
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="e.g. Landing the lunar module simulator"
            className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-[#0B3D91] focus:outline-none focus:ring-2 focus:ring-[#0B3D91]/40"
          />
        </label>

        <fieldset className="mt-5">
          <legend className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Scoring method
          </legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <label
              className={
                "flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors " +
                (mode === "tlx"
                  ? "border-[#0B3D91] bg-[#0B3D91]/10"
                  : "border-white/10 bg-white/[0.02] hover:bg-white/5")
              }
            >
              <input
                type="radio"
                name="mode"
                value="tlx"
                checked={mode === "tlx"}
                onChange={() => setMode("tlx")}
                className="mt-1 accent-[#FC3D21]"
              />
              <span>
                <span className="block text-sm font-semibold text-white">
                  Standard NASA-TLX
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-zinc-400">
                  Ratings + 15 pairwise comparisons. Produces a weighted score
                  that accounts for the relative importance of each factor.
                </span>
              </span>
            </label>
            <label
              className={
                "flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors " +
                (mode === "rtl"
                  ? "border-[#0B3D91] bg-[#0B3D91]/10"
                  : "border-white/10 bg-white/[0.02] hover:bg-white/5")
              }
            >
              <input
                type="radio"
                name="mode"
                value="rtl"
                checked={mode === "rtl"}
                onChange={() => setMode("rtl")}
                className="mt-1 accent-[#FC3D21]"
              />
              <span>
                <span className="block text-sm font-semibold text-white">
                  Raw TLX (RTLX)
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-zinc-400">
                  Ratings only. The six ratings are simply averaged. Faster to
                  administer; widely used in modern research.
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        <button
          type="button"
          onClick={onStart}
          className="mt-6 w-full rounded-xl bg-[#FC3D21] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#FC3D21]/20 transition-transform hover:scale-[1.01] active:scale-[0.99] sm:w-auto sm:px-8"
        >
          Begin assessment &rarr;
        </button>
      </div>
    </section>
  );
}
