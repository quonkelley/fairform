# FairForm MVP Build Plan (Weeks 3–5)

## Scope (Frontend-first)

- Build the full UI from Figma using mocked data; no backend changes yet.
- Persist mock data in memory and via `localStorage` so refreshes keep state.
- Keep a swappable API layer to replace with real endpoints later.
- Non-goals now: auth security, DB, server endpoints, AI backend.

## Design Handoff

- **Figma file:** [FairForm Figma](https://www.figma.com/design/dpdItkD3kVAlG0BeUkQBH8/FairForm-Design-Mockups?node-id=1-3359&m=dev&t=SJBKlURFoJiSMcuI-1)
- **Frames → Routes mapping:**
  - `Register` → `Register`
  - `User Dashboard` → `Dashboard`
  - `Case Details` → `CaseDetails`
  - `Form Filler` → `FormFill`
- **Handoff tasks:** extract design tokens (colors, type scale, radii, spacing), export assets (SVG/PNG), confirm interactions (hover, validation, error states), and responsive rules/breakpoints.

## Technical Spec

- **Location:** `docs/TECH_SPEC.md` ✅ **COMPLETED**
- **Browser support:** Modern evergreen browsers
- **Auth (MVP):** Simplest path; client-side validation + fake success flows
- **Architecture:** React + TS (Vite), Tailwind + shadcn/ui, React Query for state
- **Data models:** User, Case, CaseStep, FormAnswer (align with shared/schema.ts)
- **Mock API:** Promise-based functions mirroring future server endpoints
- **Persistence:** In-memory store + localStorage hydration

## Deliverables

- Frontend routes in `client/src`: `Register.tsx` (exists), `Dashboard.tsx`, `CaseDetails.tsx`, `FormFill.tsx`; route wiring in `App.tsx`.
- Reusable UI using existing `components/ui/*` and Tailwind.
- Mocked API module for cases, case details, and form answers; local persistence.
- Seed/demo data; loading/empty/error states; accessibility pass.

## Milestones

1) **Figma handoff:** Use provided wireframes and mapping; extract tokens/assets; confirm interactions.
2) **Tech spec:** Complete `docs/TECH_SPEC.md` with architecture, models, mock API contract. ✅ **COMPLETED**
3) **Frontend prototype (mocked API):** build pages, components, states; add local persistence.
4) **Polish & validation:** pixel-perfect pass, responsiveness, accessibility, quick user tests.

## User Flows

- New user: Register → Create first case → Case Details → AI Form Fill.
- Returning user: Login → Dashboard → Open case → Resume AI Form Fill.

## Acceptance Criteria (essential)

- **Register/Login UI:** validations and error states; fake "success" flows using mocks.
- **Dashboard:** shows cases (title, status, updatedAt); empty state; new-case CTA.
- **New Case:** required fields validated; on save, lands in Case Details.
- **Case Details:** journey shows current stage; "Next Steps" actionable list.
- **AI Form Filler:** chat prompts, collects answers, pause/resume; saves to mock store.

## Architecture Notes

- **Frontend:** React + TS (Vite). Use `react-router` in `App.tsx`. Data via `lib/queryClient.ts`.
- **Mock API:** thin client returning Promises of fixtures; backed by in-memory store + `localStorage` hydration; same function signatures as real API.
- **Types:** colocate shared types under `shared/schema.ts` (read-only for now) or local `types.ts` to avoid server coupling.
- **State:** optimistic updates for case creation; toasts via `hooks/use-toast.ts`.

## Risks & Mitigations

- **Design drift:** enforce pixel-compare against Figma; centralize tokens.
- **Future swap pain:** keep API interfaces identical to planned server endpoints.

## Validation Plan

- Tasks: sign up, create case, locate next steps, complete 3-chat flow, resume later.
- Metrics: task success rate, time-on-task, error rate, SUS.

## Implementation Notes (files to touch)

- `client/src/App.tsx` (routes), `client/src/pages/*` (new pages), `client/src/components/ui/*` (reuse), `client/src/lib/mockApi.ts` (mock), `client/src/lib/queryClient.ts` (hooks), `client/src/index.css` (tokens).

## To-dos

- [x] Draft TECH_SPEC.md with architecture, models, mock API contract
- [ ] Extract design tokens from Figma into Tailwind config
- [ ] Wire up routes in App.tsx for Register, Dashboard, CaseDetails, FormFill
- [ ] Create mock API module with localStorage persistence
- [ ] Build Register screen UI per Figma
- [ ] Build Dashboard UI: list, empty state, CTA
- [ ] Build Case Details UI: journey + next steps
- [ ] Build Form Filler chat UI with local persistence
- [ ] Add loading/empty/error states and toasts
- [ ] Make responsive and pixel-perfect against Figma
- [ ] Run 5 user tests; fix top issues
