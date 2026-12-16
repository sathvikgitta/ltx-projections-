"use client";

import { useState } from "react";
import {
  computeRawScore,
  computeWeightedScore,
  emptyRatings,
  PAIRS,
  tallyWeights,
  type ScaleKey,
} from "@/lib/tlx";
import Welcome from "@/components/Welcome";
import RatingPhase from "@/components/RatingPhase";
import PairwisePhase from "@/components/PairwisePhase";
import Results from "@/components/Results";

type Phase = "intro" | "ratings" | "pairs" | "results";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [taskName, setTaskName] = useState("");
  const [mode, setMode] = useState<"tlx" | "rtl">("tlx");

  const [ratings, setRatings] = useState<Record<ScaleKey, number>>(
    emptyRatings()
  );
  const [choices, setChoices] = useState<(ScaleKey | null)[]>(
    () => PAIRS.map(() => null)
  );

  const setRating = (key: ScaleKey, value: number) =>
    setRatings((prev) => ({ ...prev, [key]: value }));

  const setChoice = (index: number, choice: ScaleKey) =>
    setChoices((prev) => {
      const next = [...prev];
      next[index] = choice;
      return next;
    });

  const restart = () => {
    setRatings(emptyRatings());
    setChoices(PAIRS.map(() => null));
    setTaskName("");
    setPhase("intro");
  };

  const result =
    phase === "results"
      ? (() => {
          const { contributions, score } = computeWeightedScore(
            ratings,
            tallyWeights(choices)
          );
          return {
            ratings,
            weights: tallyWeights(choices),
            contributions,
            weightedScore: score,
            rawScore: computeRawScore(ratings),
            mode,
          };
        })()
      : null;

  // Progress steps shown in the header
  const steps: { key: Phase; label: string }[] =
    mode === "tlx"
      ? [
          { key: "intro", label: "Setup" },
          { key: "ratings", label: "Ratings" },
          { key: "pairs", label: "Pairwise" },
          { key: "results", label: "Results" },
        ]
      : [
          { key: "intro", label: "Setup" },
          { key: "ratings", label: "Ratings" },
          { key: "results", label: "Results" },
        ];

  const currentIndex = steps.findIndex(
    (s) =>
      s.key === phase ||
      (phase === "pairs" && s.key === "pairs")
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FC3D21] text-sm font-black text-white">
              N
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-white">NASA-TLX</div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-500">
                Task Load Index
              </div>
            </div>
          </div>

          {/* Stepper */}
          {phase !== "intro" && (
            <nav className="hidden items-center gap-1 sm:flex">
              {steps.map((s, i) => (
                <div key={s.key} className="flex items-center">
                  <div
                    className={
                      "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium " +
                      (i <= currentIndex
                        ? "bg-white/10 text-white"
                        : "text-zinc-600")
                    }
                  >
                    <span
                      className={
                        "inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] " +
                        (i < currentIndex
                          ? "bg-[#FC3D21] text-white"
                          : i === currentIndex
                          ? "bg-[#0B3D91] text-white"
                          : "bg-white/10 text-zinc-500")
                      }
                    >
                      {i < currentIndex ? "\u2713" : i + 1}
                    </span>
                    {s.label}
                  </div>
                  {i < steps.length - 1 && (
                    <span className="mx-1 h-px w-4 bg-white/15" />
                  )}
                </div>
              ))}
            </nav>
          )}

          {taskName && phase !== "intro" && (
            <span className="hidden max-w-[200px] truncate text-xs text-zinc-500 md:inline">
              Task: <span className="text-zinc-300">{taskName}</span>
            </span>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="px-4 py-8 sm:px-6 sm:py-12">
        {phase === "intro" && (
          <Welcome
            taskName={taskName}
            setTaskName={setTaskName}
            mode={mode}
            setMode={setMode}
            onStart={() => setPhase("ratings")}
          />
        )}

        {phase === "ratings" && (
          <RatingPhase
            ratings={ratings}
            setRating={setRating}
            onBack={() => setPhase("intro")}
            onContinue={() =>
              setPhase(mode === "tlx" ? "pairs" : "results")
            }
            mode={mode}
          />
        )}

        {phase === "pairs" && (
          <PairwisePhase
            choices={choices}
            setChoice={setChoice}
            onBack={() => setPhase("ratings")}
            onContinue={() => setPhase("results")}
          />
        )}

        {phase === "results" && result && (
          <Results result={result} onRestart={restart} />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-6 text-center sm:px-6">
        <p className="text-xs text-zinc-600">
          NASA-TLX was developed by Sandra G. Hart &amp; Lowell E. Staveland
          (1988). This is an independent interactive mirror for educational
          use.
        </p>
      </footer>
    </main>
  );
}
