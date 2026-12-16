# NASA-TLX — Task Load Index (Interactive Mirror)

An interactive, faithful mirror of the **NASA Task Load Index (NASA-TLX)** — the
most widely used subjective workload assessment instrument — built with
**Next.js 16 + React 19 + TypeScript + Tailwind CSS**.

The NASA-TLX captures perceived workload across six dimensions and produces a
single 0–100 score. This app reproduces the full original instrument as an
interactive web experience.

## What it does

1. **Setup** — optionally name the task you are assessing, then choose a
   scoring method:
   - **Standard NASA-TLX** — ratings + 15 pairwise comparisons → weighted score
   - **Raw TLX (RTLX)** — ratings only, simple average (faster to administer)
2. **Rating Phase** — rate each of the six subscales on a 0–100 bipolar scale
   (21 ticks, steps of 5) with Low/High (and Good/Poor for Performance) anchors:
   - Mental Demand (MD)
   - Physical Demand (PD)
   - Temporal Demand (TD)
   - Performance (OP)
   - Effort (EF)
   - Frustration Level (FR)
3. **Pairwise Phase** *(standard TLX only)* — all C(6,2) = 15 pairwise
   comparisons; your choices become the per-factor weights (0–5 each).
4. **Results** — animated dial showing the overall 0–100 score with a workload
   band (Very Low → Very High), plus a per-factor contribution bar chart and
   the formula `Rating × (Tally ÷ 15)` shown inline.

## Scoring

```
Standard TLX:  score = Σ ( rating_i × tally_i / 15 )      // 0–100
Raw TLX:       score = mean( rating_i )                     // 0–100
```

Matches Hart & Staveland (1988).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Build for production

```bash
npm run build
npm start
```

## Project structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Main orchestrator (multi-phase flow)
│   └── globals.css       # Theme + range-input styles
├── components/
│   ├── Welcome.tsx       # Setup / intro screen
│   ├── RatingScale.tsx   # Single 0-100 bipolar scale
│   ├── RatingPhase.tsx   # All six subscale ratings
│   ├── PairwisePhase.tsx # 15 pairwise comparisons
│   └── Results.tsx       # Score + breakdown dashboard
└── lib/
    └── tlx.ts            # Subscale data, pairs, scoring functions
```

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript 5](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)

## Attribution

NASA-TLX was developed by **Sandra G. Hart** and **Lowell E. Staveland** (1988)
at NASA Ames Research Center. This is an independent interactive mirror of the
instrument for educational use; it is **not affiliated with or endorsed by
NASA**.

## License

MIT
