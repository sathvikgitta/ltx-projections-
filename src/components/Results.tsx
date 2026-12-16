"use client";

import { useMemo } from "react";
import {
  SUBSCALES,
  type ScaleKey,
  type TlxResult,
  workloadBand,
} from "@/lib/tlx";

interface ResultsProps {
  result: TlxResult;
  onRestart: () => void;
}

export default function Results({ result, onRestart }: ResultsProps) {
  const { ratings, weights, contributions, weightedScore, rawScore, mode } =
    result;

  const headline = mode === "tlx" ? weightedScore : rawScore;
  const band = workloadBand(headline);

  const sorted = useMemo(
    () =>
      [...SUBSCALES].sort(
        (a, b) =>
          contributions[b.key] - contributions[a.key]
      ),
    [contributions]
  );

  const maxContribution = Math.max(
    ...SUBSCALES.map((s) => contributions[s.key] || 0.01)
  );

  return (
    <section className="mx-auto w-full max-w-4xl">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#FC3D21]">
          {mode === "tlx" ? "NASA-TLX Score" : "Raw TLX (RTLX) Score"}
        </p>
        <div className="mt-3 flex flex-col items-center">
          <div
            className="relative flex h-40 w-40 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(${band.color} ${headline}%, rgba(255,255,255,0.06) ${headline}%)`,
            }}
          >
            <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-zinc-950">
              <span className="text-4xl font-bold tabular-nums text-white">
                {headline}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">
                out of 100
              </span>
            </div>
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{ backgroundColor: `${band.color}1A`, color: band.color }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: band.color }}
            />
            {band.label} workload
          </div>
        </div>
      </div>

      {mode === "tlx" && (
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center sm:p-5">
          <p className="text-sm text-zinc-400">
            For comparison, the <strong className="text-zinc-200">Raw TLX</strong>{" "}
            (simple average of the six ratings, no weighting) for this session
            is{" "}
            <strong className="text-white tabular-nums">{rawScore}</strong>{" "}
            / 100.
          </p>
        </div>
      )}

      {/* Per-factor breakdown */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">
            Factor breakdown
          </h3>
          <span className="text-xs text-zinc-500">
            {mode === "tlx"
              ? "Weighted contribution = Rating \u00d7 (Tally \u00f7 15)"
              : "Rating contributes equally to the mean"}
          </span>
        </div>

        <div className="grid gap-4">
          {sorted.map((s) => {
            const rating = ratings[s.key];
            const weight = weights[s.key];
            const contrib = contributions[s.key] ?? 0;
            const barPct = Math.max(
              2,
              Math.round((contrib / maxContribution) * 100)
            );
            const ratingPct = rating;
            return (
              <div key={s.key} className="grid grid-cols-1 gap-2 sm:grid-cols-[180px_1fr_auto] sm:items-center">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: s.color }}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-white">
                      {s.name}
                    </div>
                    {mode === "tlx" && (
                      <div className="text-[11px] text-zinc-500">
                        tally {weight}/5
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  {/* Contribution bar (weighted) or rating bar (rtl) */}
                  <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="absolute top-0 left-0 h-full rounded-full transition-[width] duration-500"
                      style={{
                        width: `${
                          mode === "tlx" ? barPct : ratingPct
                        }%`,
                        backgroundColor: s.color,
                      }}
                    />
                  </div>
                  {mode === "tlx" && (
                    <div className="text-[11px] text-zinc-500">
                      Rating {rating} &times; w {(weight / 15).toFixed(2)} ={" "}
                      <span className="text-zinc-300 tabular-nums">
                        {contrib.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <span className="text-base font-semibold tabular-nums text-white">
                    {mode === "tlx"
                      ? contrib.toFixed(1)
                      : rating}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 border-t border-white/10 pt-4 text-right">
          <span className="text-sm text-zinc-400">Overall</span>
          <span className="ml-3 text-2xl font-bold tabular-nums text-white">
            {headline}
          </span>
          <span className="ml-1 text-sm text-zinc-500">/ 100</span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="rounded-xl bg-[#FC3D21] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FC3D21]/20 transition-transform hover:scale-[1.02] active:scale-95"
        >
          Assess another task
        </button>
      </div>

      <p className="mt-8 text-center text-xs leading-relaxed text-zinc-600">
        NASA-TLX is a subjective workload assessment tool developed by Sandra
        Hart at NASA Ames Research Center. This is an independent mirror of the
        instrument for educational use; it is not affiliated with or endorsed
        by NASA.
      </p>
    </section>
  );
}
