"use client";

import { useMemo } from "react";
import type { Subscale } from "@/lib/tlx";
import { RATING_MAX, RATING_STEP, RATING_STEPS } from "@/lib/tlx";

interface RatingScaleProps {
  subscale: Subscale;
  value: number;
  onChange: (value: number) => void;
}

/**
 * Mirrors the original NASA-TLX paper rating scale:
 * a horizontal bar with 21 ticks (0..100 in steps of 5), a movable slider,
 * and Low/High (or Good/Poor) anchors at each end.
 */
export default function RatingScale({
  subscale,
  value,
  onChange,
}: RatingScaleProps) {
  const ticks = useMemo(
    () => Array.from({ length: RATING_STEPS }, (_, i) => i * RATING_STEP),
    []
  );

  const percent = (value / RATING_MAX) * 100;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <span
          className="mt-1 inline-block h-3 w-3 shrink-0 rounded-full"
          style={{ backgroundColor: subscale.color }}
          aria-hidden
        />
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-white sm:text-lg">
            {subscale.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">
            {subscale.question}
          </p>
        </div>
      </div>

      {/* Scale */}
      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wide text-zinc-500">
          <span>{subscale.low}</span>
          <span className="text-zinc-300">{value}</span>
          <span>{subscale.high}</span>
        </div>

        {/* Tick bar */}
        <div className="relative h-12 select-none">
          {/* Track */}
          <div className="absolute top-1/2 left-0 h-1 w-full -translate-y-1/2 rounded-full bg-white/10" />
          {/* Filled portion */}
          <div
            className="absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full transition-[width] duration-150"
            style={{ width: `${percent}%`, backgroundColor: subscale.color }}
          />
          {/* Tick marks */}
          <div className="absolute top-0 left-0 flex h-full w-full items-center justify-between px-0">
            {ticks.map((t) => {
              const isMajor = t % 20 === 0;
              return (
                <div
                  key={t}
                  className="flex flex-col items-center"
                  onClick={() => onChange(t)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onChange(t);
                    }
                  }}
                >
                  <div
                    className={
                      isMajor
                        ? "h-3 w-0.5 bg-zinc-400"
                        : "h-2 w-px bg-zinc-600"
                    }
                  />
                  {isMajor && (
                    <span className="mt-1 text-[10px] tabular-nums text-zinc-500">
                      {t}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {/* Slider handle */}
          <div
            className="absolute top-1/2 z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-white bg-zinc-900 shadow-lg transition-transform hover:scale-110"
            style={{ left: `${percent}%` }}
            title={`${value} / 100`}
          />
        </div>

        {/* Native range input overlaid for accessibility / dragging */}
        <input
          type="range"
          min={0}
          max={RATING_MAX}
          step={RATING_STEP}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={`${subscale.name} rating`}
          className="tlx-range-input mt-[-3rem] h-12 w-full cursor-pointer opacity-0"
        />
      </div>

      {/* Description toggle */}
      <details className="mt-4 group">
        <summary className="cursor-pointer text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-300">
          What does this scale measure?
        </summary>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {subscale.description}
        </p>
      </details>
    </div>
  );
}
