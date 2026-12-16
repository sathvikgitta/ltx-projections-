"use client";

import { SUBSCALES, type ScaleKey } from "@/lib/tlx";
import RatingScale from "./RatingScale";

interface RatingPhaseProps {
  ratings: Record<ScaleKey, number>;
  setRating: (key: ScaleKey, value: number) => void;
  onContinue: () => void;
  onBack: () => void;
  mode: "tlx" | "rtl";
}

export default function RatingPhase({
  ratings,
  setRating,
  onContinue,
  onBack,
  mode,
}: RatingPhaseProps) {
  const answered = SUBSCALES.filter((s) => ratings[s.key] !== null).length;

  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FC3D21]">
          Step 1 of {mode === "tlx" ? "2" : "1"} &middot; Ratings
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Rate each workload factor
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          For each of the six scales below, drag the slider (or click a tick)
          to indicate where on the scale your experience of the task fell. The
          scales range from 0 to 100 in steps of 5.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-5">
        {SUBSCALES.map((s) => (
          <RatingScale
            key={s.key}
            subscale={s}
            value={ratings[s.key]}
            onChange={(v) => setRating(s.key, v)}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/30 hover:bg-white/5"
        >
          Back
        </button>
        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-500">
            {answered} / {SUBSCALES.length} scales placed
          </span>
          <button
            type="button"
            onClick={onContinue}
            className="rounded-xl bg-[#FC3D21] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FC3D21]/20 transition-transform hover:scale-[1.02] active:scale-95"
          >
            Continue
            {mode === "tlx" ? " to Pairwise" : " to Results"}
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
