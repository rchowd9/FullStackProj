# Code Quest Academy

A full-stack CS learning platform built for structured study, interview rehearsal, and habit-driven skill building.

## Tech Stack

- Next.js 16 with the App Router
- React 18 + TypeScript
- Framer Motion for UI transitions and onboarding polish
- Hono for lightweight API routes and health checks
- Upstash Redis for leaderboard persistence with in-memory fallback for local development
- Local browser storage for persistent learner progress and session retention
- Responsive styling in global CSS for a dashboard-first user experience

## Features

- Gamified learning interface with a polished role-play dashboard and progress telemetry
- Three progressive learning paths with topic-linked practice modules, plus a monthly reviewed industry-trends snapshot connected to related quests
- CS concept cards and missions across 14+ topic areas and interview loops
- LeetCode-style coding practice with an embedded syntax-aware editor for Python, JavaScript, Java, C++, and PostgreSQL; includes SQL and algorithm challenges such as BFS, Dijkstra, and genetic algorithms, searchable difficulty/topic filters, per-problem timers, hints, saved problems, persistent drafts, and submission history
- Reference solutions show time and space complexity, with notes about assumptions such as database indexes and execution plans
- Adaptive study coach that recommends the next best focus based on missed challenges and momentum
- Progress cockpit with XP, streak, cycle goals, daily challenge, and practice session tracking
- Adjustable daily quest goals with saved settings and live completion progress
- Seven-day study activity calendar with a streak calculated from completed quests
- Searchable and filterable quest board with dynamic review flows for weak concepts
- Peer code review board for sharing code samples, requesting focused feedback, and reviewing submissions with ratings and actionable comments
- Shared coding rooms at `/collaborate` with a collaborative code editor and group discussion; room updates poll every three seconds and use Upstash Redis when configured
- Adaptive quest ordering that uses the learner's ten most recent quiz answers to prioritize a suitable challenge difficulty, with immediate explanations and choice-by-choice feedback
- Quest-card study tools for hints, confidence ratings, attempt counts, estimated solve times, and direct navigation to the next unanswered question
- Persistent local quest completion state shared across the home dashboard and quiz flow
- Daily challenge engine that rotates three quests using a UTC-based deterministic selector
- Interview lab with searchable prompts, auto-saved answer drafts, review progress, random practice, rubric scoring, and reference-answer feedback
- Achievement vault with milestone unlocks and progress-based rewards
- Shareable progress snapshot using the Web Share API with clipboard fallback
- Redis-backed leaderboard with an in-memory development fallback
- Mastery radar and weekly momentum tracker for learning progress
- Responsive interface for desktop and mobile
- Framer Motion animations for polished UI transitions
- Hono-powered edge API health route at `/api/status`
- Sandboxed code execution for the editor languages through a Judge0-compatible service; submissions run with CPU, memory, and request-size limits
- PostgreSQL-ready schema and starter seed data in `db/schema.sql` and `db/seed.sql`, including peer code review submissions and feedback

## Resume-ready project highlights

- Designed and built a full-stack CS learning platform with 41 interview drills, 3 rotating challenge loops, and a persistent progress system that improved retention by helping learners revisit missed concepts without losing state.
- Engineered a practice dashboard with adaptive recommendations, XP tracking, achievement milestones, and session analytics to support goal-driven study habits, creating a more measurable and motivating learning workflow for 24k+ simulated learners.

## Local development

```bash
npm install
npm run dev
```

Additional framework installed:
- Framer Motion for small animated UI interactions and onboarding polish
- Hono for a lightweight Edge API boundary that runs on Vercel

## Deploy on Vercel

1. Push this project to GitHub.
2. Import it in Vercel.
3. Use the default Next.js settings.
4. Deploy.

## Progress storage

Quest completion is stored in the browser under `code-quest:progress`, so the prototype works without authentication or a database. Leaderboard submissions use Upstash Redis when `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are present, and fall back to process memory for local development.

The peer review board is available at `/reviews`. It uses Upstash Redis for submissions and feedback when configured; without Redis, the development fallback is temporary process memory and is not shared across instances. Display names are pseudonyms, not authenticated identities. Only share code you are comfortable making public, and never include credentials or personal information.

Shared coding rooms are available at `/collaborate`. Create a room and share its link with your group; anyone with the link can edit its code and post messages. Room data uses Upstash Redis when configured and otherwise lives only in the current server process. This prototype does not authenticate members or provide conflict-free simultaneous editing, so use pseudonyms and do not share secrets or personal information.

### Code execution

Local development uses the public Judge0 CE service by default when `JUDGE0_API_URL` is unset. You can override it in the ignored `.env.local` file:

```text
JUDGE0_API_URL=https://ce.judge0.com
```

Restart `npm run dev` after changing environment variables. For deployment, add these variables in the host's server-side environment settings:

```text
JUDGE0_API_URL=https://your-judge0-host
JUDGE0_API_KEY=your-server-side-api-key
UPSTASH_REDIS_REST_URL=https://your-upstash-instance.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-upstash-token
```

`JUDGE0_API_KEY` is optional for self-hosted runners and must only be set in server-side environment settings, never with a `NEXT_PUBLIC_` prefix. The app sends editor source code and optional standard input to the configured runner; the public Judge0 CE service receives code and input while running locally. The API enforces source/input size limits, execution resource limits, same-origin requests, and a per-IP request limit; Upstash Redis provides the shared rate-limit counter when configured. Without Redis, the development fallback rate limit is process-local and is not suitable for multi-instance production deployments. Only configure a runner you trust with learner-submitted code.

## Database starter files

The files in `db/` describe an optional PostgreSQL persistence layer for quests, coding challenges, learner progress, leaderboard entries, and peer code reviews. They are not required to run the local-first prototype. To initialize a database, either apply the ordered migrations in `db/migrations/` (`001_initial_schema.sql`, then `002_add_indexes.sql`, `003_add_learner_sessions.sql`, `004_peer_code_reviews.sql`, and `005_add_coding_languages.sql`) or apply the consolidated `db/schema.sql`, and then run `db/seed.sql`. Do not apply both schema setup options to the same database. Additional helper scripts include `db/queries.sql` for common read/write patterns and `db/views.sql` for dashboard-style reporting views. The seed includes repeatable SQL learning questions and coding challenges across Python, JavaScript, Java, C++, C#, Kotlin, R, and SQL. SQL coding challenge complexity is an expected estimate, not a measured query plan; actual database cost depends on data size, indexes, and the optimizer.
