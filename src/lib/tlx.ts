// NASA-TLX core data and scoring logic
// Reference: Hart & Staveland (1988); Hart (2006) NASA-TLX load index.

export type ScaleKey =
  | "MD"
  | "PD"
  | "TD"
  | "OP"
  | "EF"
  | "FR";

export interface Subscale {
  key: ScaleKey;
  name: string;
  shortName: string;
  /** Low-end anchor label */
  low: string;
  /** High-end anchor label */
  high: string;
  /** Short description shown to the rater */
  description: string;
  /** Longer explanation of what the scale measures */
  question: string;
  /** Accent color (hex) used in the UI for this factor */
  color: string;
}

export const SUBSCALES: Subscale[] = [
  {
    key: "MD",
    name: "Mental Demand",
    shortName: "Mental",
    low: "Low",
    high: "High",
    description:
      "How much mental and perceptual activity was required (e.g., thinking, deciding, calculating, remembering, looking, searching)? Was the task easy or demanding, simple or complex, exacting or forgiving?",
    question: "How mentally demanding was the task?",
    color: "#0B3D91",
  },
  {
    key: "PD",
    name: "Physical Demand",
    shortName: "Physical",
    low: "Low",
    high: "High",
    description:
      "How much physical activity was required (e.g., pushing, pulling, turning, controlling, activating)? Was the task easy or demanding, slow or brisk, slack or strenuous, restful or laborious?",
    question: "How physically demanding was the task?",
    color: "#1E6FBA",
  },
  {
    key: "TD",
    name: "Temporal Demand",
    shortName: "Temporal",
    low: "Low",
    high: "High",
    description:
      "How much time pressure did you feel due to the rate or pace at which the tasks or task elements occurred? Was the pace slow and leisurely or rapid and frantic?",
    question: "How hurried or rushed was the pace of the task?",
    color: "#FC3D21",
  },
  {
    key: "OP",
    name: "Performance",
    shortName: "Performance",
    low: "Good",
    high: "Poor",
    description:
      "How successful were you in accomplishing what you were asked to do? How satisfied were you with your performance in accomplishing these goals?",
    question: "How successful were you in accomplishing your own goals?",
    color: "#E0A800",
  },
  {
    key: "EF",
    name: "Effort",
    shortName: "Effort",
    low: "Low",
    high: "High",
    description:
      "How hard did you have to work (mentally and physically) to accomplish your level of performance?",
    question:
      "How hard did you have to work to accomplish your level of performance?",
    color: "#7B5CB8",
  },
  {
    key: "FR",
    name: "Frustration Level",
    shortName: "Frustration",
    low: "Low",
    high: "High",
    description:
      "How insecure, discouraged, irritated, stressed, and annoyed were you? Did you feel secure, gratified, content, relaxed, and complacent?",
    question:
      "How insecure, discouraged, irritated, stressed, and annoyed were you?",
    color: "#C8412B",
  },
];

export const SUBSCALE_MAP: Record<ScaleKey, Subscale> = SUBSCALES.reduce(
  (acc, s) => {
    acc[s.key] = s;
    return acc;
  },
  {} as Record<ScaleKey, Subscale>
);

// All C(6,2) = 15 pairwise combinations, in the canonical NASA-TLX order.
export const PAIRS: [ScaleKey, ScaleKey][] = [
  ["MD", "PD"],
  ["MD", "TD"],
  ["MD", "OP"],
  ["MD", "EF"],
  ["MD", "FR"],
  ["PD", "TD"],
  ["PD", "OP"],
  ["PD", "EF"],
  ["PD", "FR"],
  ["TD", "OP"],
  ["TD", "EF"],
  ["TD", "FR"],
  ["OP", "EF"],
  ["OP", "FR"],
  ["EF", "FR"],
];

/** Number of gradations on each rating scale (0..100 in steps of 5 => 21 ticks). */
export const RATING_STEPS = 21;
export const RATING_MAX = 100;
export const RATING_STEP = 5;

/** Convert a 0..(STEPS-1) index to a 0..100 rating value. */
export function indexToRating(index: number): number {
  return Math.min(index, RATING_STEPS - 1) * RATING_STEP;
}

/** Convert a 0..100 rating back to a tick index. */
export function ratingToIndex(rating: number): number {
  return Math.round(rating / RATING_STEP);
}

export interface TlxResult {
  /** Raw 0..100 rating per subscale */
  ratings: Record<ScaleKey, number>;
  /** Weight = number of times the factor was chosen in pairwise comparison (0..5) */
  weights: Record<ScaleKey, number>;
  /** Computed subscale weighted contributions (rating * weight / 15) */
  contributions: Record<ScaleKey, number>;
  /** Weighted overall workload (standard TLX), 0..100 */
  weightedScore: number;
  /** Raw TLX (RTLX): simple mean of the six ratings, 0..100 */
  rawScore: number;
  /** Mode used */
  mode: "tlx" | "rtl";
}

/** Compute the weighted (standard) NASA-TLX score. */
export function computeWeightedScore(
  ratings: Record<ScaleKey, number>,
  weights: Record<ScaleKey, number>
): { contributions: Record<ScaleKey, number>; score: number } {
  const contributions = {} as Record<ScaleKey, number>;
  let total = 0;
  for (const s of SUBSCALES) {
    const w = weights[s.key] ?? 0;
    // Each tally point contributes 1/15 of the rating.
    const contrib = (ratings[s.key] * w) / 15;
    contributions[s.key] = contrib;
    total += contrib;
  }
  return { contributions, score: Math.round(total * 10) / 10 };
}

/** Compute the Raw TLX (RTLX) score: average of the six ratings. */
export function computeRawScore(ratings: Record<ScaleKey, number>): number {
  const sum = SUBSCALES.reduce((acc, s) => acc + (ratings[s.key] ?? 0), 0);
  return Math.round((sum / SUBSCALES.length) * 10) / 10;
}

export function emptyRatings(): Record<ScaleKey, number> {
  return { MD: 0, PD: 0, TD: 0, OP: 0, EF: 0, FR: 0 };
}

export function emptyWeights(): Record<ScaleKey, number> {
  return { MD: 0, PD: 0, TD: 0, OP: 0, EF: 0, FR: 0 };
}

/** Build weights tally from an array of pairwise choices (length = PAIRS.length). */
export function tallyWeights(
  choices: (ScaleKey | null)[]
): Record<ScaleKey, number> {
  const w = emptyWeights();
  choices.forEach((choice, i) => {
    if (!choice) return;
    const pair = PAIRS[i];
    if (!pair) return;
    if (choice === pair[0] || choice === pair[1]) {
      w[choice] += 1;
    }
  });
  return w;
}

export function workloadBand(score: number): {
  label: string;
  color: string;
} {
  if (score < 20) return { label: "Very Low", color: "#3FA34D" };
  if (score < 40) return { label: "Low", color: "#8FB339" };
  if (score < 60) return { label: "Moderate", color: "#E0A800" };
  if (score < 80) return { label: "High", color: "#E8732C" };
  return { label: "Very High", color: "#C8412B" };
}
