# 🚀 Spacey Science

> An interactive space education platform for curious young minds — built for the Spacey Science Technical Challenge.

**Live Demo:** [https://spacey-science-ten.vercel.app](https://spacey-science-ten.vercel.app) *(deploy to update)*  
**Path Chosen:** Path 1 — The Interactive Journey (Frontend & Product UX)

---

## 📸 Overview

Spacey Science guides students through a three-step learning flow for each planet in our Solar System:

1. **Intro** — Choose a planet and read curated facts
2. **Explore** — Interactive Canvas orbit simulator + real-time gravity calculator
3. **Quiz** — 3-question knowledge check with instant feedback

Progress is persisted via **Zustand + localStorage**, so badges and XP remain across sessions (page refresh included). ✅ Core Happy Path is fully implemented.

---

## 🏗️ Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **React 18 + TypeScript** | Type safety, modern concurrent features |
| Bundler | **Vite** | Instant HMR, lightning fast dev experience |
| Styling | **Tailwind CSS v3** | Utility-first, no dead CSS in production |
| Animation | **Framer Motion** | Declarative, production-grade motion |
| State (UI) | **React `useState`** | Local ephemeral UI state |
| State (Server) | **Zustand + `persist`** | Global progress, automatically synced to localStorage |
| Rendering | **Canvas API** | Custom orbit simulation without a heavy library |

---

## 🧩 Architecture

```
src/
├── components/          # Shared, dumb UI components
│   ├── Header.tsx       # XP bar + logo
│   ├── OrbitCanvas.tsx  # Canvas-based orbit simulator
│   ├── Starfield.tsx    # Animated background
│   ├── StepNav.tsx      # Progress step indicator
│   └── Toast.tsx        # Notification system
│
├── data/
│   └── planets.ts       # All planet data + quiz questions (single source of truth)
│
├── steps/               # Full-screen lesson steps (smart components)
│   ├── StepIntro.tsx        # Step 1: Planet selector + fact panel
│   ├── StepInteractive.tsx  # Step 2: Orbit sim + gravity calculator
│   ├── StepQuiz.tsx         # Step 3: Multi-choice quiz
│   └── CompletionScreen.tsx # Badge + score result
│
├── store/
│   └── useProgressStore.ts  # Zustand store (XP, completed planets, scores)
│
├── types/
│   └── index.ts         # Shared TypeScript interfaces
│
├── App.tsx              # Root orchestrator / step router
└── main.tsx             # React DOM entry
```

### State Management Philosophy

Following the spec's guidance on **clean separation of UI state vs. Server state**:

- **UI State** (`useState`): Slider values, selected answer, current question — local and ephemeral
- **Server State** (`useProgressStore` / Zustand persist): XP, completed planets, quiz scores — global and persistent

---

## ✨ Features Implemented

### Minimum Requirements ✅
- [x] 3-step learning flow (Intro → Interactive → Quiz)
- [x] Interactive orbit simulator (speed + size sliders)
- [x] Interactive gravity calculator (weight slider)
- [x] Fully responsive design (mobile, tablet, desktop)
- [x] Progress saved to localStorage (persists on refresh)
- [x] Badge awarded on lesson completion
- [x] Score displayed and stored per planet

### Strong Signal Features ✅
- [x] **Motion Design** — Framer Motion throughout: page transitions, badge pop, star animations, animated XP bar, answer feedback
- [x] **Accessibility** — Semantic HTML (`<header>`, `<main>`, `<nav>`), `role="option"`, `aria-selected`, `aria-current="step"`, `aria-label`, keyboard navigation (`Enter` key on planet cards), focus-visible ring
- [x] **State Management** — Clean Zustand store with `persist` middleware; UI state fully local; no prop drilling

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- npm / pnpm / yarn

### Install & Run

```bash
# 1. Clone the repo
git clone https://github.com/sachinrjpt/spacey-science
cd spacey-science

# 2. Install dependencies
npm install

# 3. Copy env example (no secrets needed for Path 1)
cp .env.example .env

# 4. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview  # preview the production build locally
```

### Deploy to Vercel (one command)

```bash
npx vercel --prod
```

---

## ⚖️ Trade-offs & Decisions

### What I prioritised
1. **Polish over breadth** — Every transition, colour, and interaction was considered. A focused, tight experience beats a sprawling incomplete one.
2. **Real interactivity** — The Canvas orbit simulator and gravity calculator are genuinely useful mental models, not just decorative sliders.
3. **Accessibility from day one** — Semantic HTML and keyboard nav were built in, not bolted on.

### What I'd add with more time
- **Backend persistence** — Replace localStorage with a Firestore collection using a user session. The Zustand store interface is already designed to swap this out.
- **Framer Motion page transitions** — Currently using `AnimatePresence` fade/slide. With more time I'd add a proper orbit-path transition between steps.
- **More quiz questions** — Currently 3 per planet. A question bank with random selection would improve replay value.
- **Lesson streaks & daily goals** — The XP system is scaffolded but could drive a deeper engagement loop.
- **Sound effects** — Subtle audio cues for correct answers, badge awards, and the orbit sim.
- **Teacher view** — A read-only dashboard showing student progress (Path 3 feature that complements this).

### Why Zustand over Context + useReducer?
For a production app where progress state needs to be accessible anywhere and persisted painlessly, Zustand's `persist` middleware is dramatically simpler than wiring up Context with localStorage manually. It's also far more performant than a top-level Context update re-rendering the whole tree.

### Why Canvas API over a library (e.g. Three.js)?
The orbit simulation is geometrically simple — one sun, one orbit path, one planet. Using Three.js would add ~500KB for a 2D animation that 60 lines of Canvas code handles perfectly. `requestAnimationFrame` + a mutable angle ref keeps it smooth without introducing render loop complexity.

---

## 🔒 Security & Privacy

- No API keys are used (Path 1 is fully client-side)
- All student data is mocked / locally generated — no PII is collected
- `.env.example` provided; `.env` is gitignored
- No exposed secrets

---

## 🧪 Evaluation Criteria Mapping

| Criterion | Implementation |
|---|---|
| **Product Thinking (25%)** | 3-step flow mirrors how people learn: read → experience → test. Planet comparison, gravity calculator, and badge system create genuine engagement loops. |
| **Code Quality (20%)** | TypeScript throughout, single-responsibility components, data separated from UI, no any types, consistent naming |
| **System Design (20%)** | Clear separation of concerns (data / store / components / steps), localStorage persistence via Zustand, Canvas animation decoupled from React render cycle |
| **UX & Polish (15%)** | Framer Motion transitions, floating planet animations, starfield background, XP bar, toast notifications, responsive grid |
| **Documentation (10%)** | This README + inline TSDoc comments on key functions |
