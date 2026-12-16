"use client";

import { PAIRS, SUBSCALE_MAP, type ScaleKey } from "@/lib/tlx";

interface PairwisePhaseProps {
  choices: (ScaleKey | null)[];
  setChoice: (index: number, choice: ScaleKey) => void;
  onContinue: () => void;
  onBack: () => void;
}

export default function PairwisePhase({
  choices,
  setChoice,
  onContinue,
  onBack,
}: PairwisePhaseProps) {
  const answered = choices.filter(Boolean).length;

  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FC3D21]">
          Step 2 of 2 &middot; Weighting
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Which factor mattered more?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          For each pair below, tap the factor that was more important to the
          workload you experienced in this task. Your choices become the weights
          applied to each rating (a factor chosen more often weighs more
          heavily). Each factor can be picked between 0 and 5 times.
        </p>
      </div>

      <ol className="grid gap-3 sm:gap-4">
        {PAIRS.map((pair, i) => {
          const a = SUBSCALE_MAP[pair[0]];
          const b = SUBSCALE_MAP[pair[1]];
          const choice = choices[i];
          return (
            <li
              key={i}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-zinc-500">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-[11px] font-semibold text-zinc-300">
                  {i + 1}
                </span>
                <span>Comparison {i + 1} of {PAIRS.length}</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[a, b].map((factor) => {
                  const selected = choice === factor.key;
                  return (
                    <button
                      key={factor.key}
                      type="button"
                      onClick={() => setChoice(i, factor.key)}
                      className={
                        "group relative flex items-start gap-3 rounded-xl border p-4 text-left transition-all " +
                        (selected
                          ? "border-transparent bg-white/10 ring-2"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/5")
                      }
                      style={
                        selected
                          ? ({ ["--tw-ring-color" as string]: factor.color } as React.CSSProperties)
                          : undefined
                      }
                    >
                      <span
                        className="mt-1 inline-block h-3 w-3 shrink-0 rounded-full transition-transform group-hover:scale-125"
                        style={{ backgroundColor: factor.color }}
                        aria-hidden
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white">
                          {factor.name}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-zinc-400">
                          {factor.shortName} workload contribution
                        </span>
                      </span>
                      {selected && (
                        <span
                          className="absolute top-3 right-3 text-xs font-bold"
                          style={{ color: factor.color }}
                        >
                          &#10003;
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/5"
        >
          &larr; Back to ratings
        </button>
        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-500">
            {answered} / {PAIRS.length} comparisons answered
          </span>
          <button
            type="button"
            onClick={onContinue}
            disabled={answered < PAIRS.length}
            className="rounded-xl bg-[#FC3D21] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FC3D21]/20 transition-transform hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
          >
            See results &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
