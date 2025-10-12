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

## Implementation Tasks

### Phase 1: Foundation & Setup
- [x] **Task 1.0:** Draft TECH_SPEC.md with architecture, models, mock API contract
- [x] **Task 1.1:** Extract design tokens from Figma (colors, typography, spacing, radius) and update `tailwind.config.ts`
- [x] **Task 1.2:** Create type definitions in `client/src/types/index.ts` (User, Case, CaseStep, FormAnswer, ChatMessage)
- [x] **Task 1.3:** Build mock API module `client/src/lib/mockApi.ts` with localStorage persistence layer
- [x] **Task 1.4:** Create mock data fixtures in `client/src/lib/fixtures.ts` (sample users, cases, steps, messages)
- [x] **Task 1.5:** Set up React Router in `App.tsx` with routes for Register, Dashboard, CaseDetails, FormFill

### Phase 2: Core Pages
- [x] **Task 2.1:** Build Register/Login page UI matching Figma (forms, validation, error states)
- [x] **Task 2.2:** Build Dashboard page with case list, empty state, and "Start New Case" CTA
- [x] **Task 2.3:** Build Case Details page with Case Journey visual tracker and Next Steps list
- [x] **Task 2.3.1:** Simplify Case Journey to show completed, current, and next 2-3 steps (less overwhelming)
- [x] **Task 2.4:** Build Form Filler page with chat interface and message display

### Phase 2.5: Realistic Case Data
- [x] **Task 2.5:** Create case-type-specific journey templates (employment, housing, consumer, etc.)
- [x] **Task 2.6:** Generate realistic next steps based on case type and current progress
- [x] **Task 2.7:** Update mock API to use case-type-specific data instead of generic fixtures
- [ ] **Task 2.8:** Implement dynamic journey generation based on case type and jurisdiction

### Phase 3: Domain Components
- [ ] **Task 3.1:** Create CaseList component (displays user cases with status, date, click handler) 
- [ ] **Task 3.2:** Create CaseJourney component (visual progress tracker with steps)
- [ ] **Task 3.3:** Create NextStepsList component (actionable task list with checkboxes)
- [ ] **Task 3.4:** Create ChatInterface component (message bubbles, input, send handler)
- [ ] **Task 3.5:** Create NewCaseForm component (modal/dialog with form fields and validation)

### Phase 4: State & Data Flow
- [ ] **Task 4.1:** Wire up React Query hooks for auth (useLogin, useRegister, useCurrentUser)
- [ ] **Task 4.2:** Wire up React Query hooks for cases (useCases, useCase, useCreateCase, useUpdateCase)
- [ ] **Task 4.3:** Wire up React Query hooks for form filling (useFormAnswers, useSaveAnswer, useChatMessages)
- [ ] **Task 4.4:** Implement optimistic updates for case creation and form submissions
- [ ] **Task 4.5:** Add toast notifications for success/error states

### Phase 5: UX Polish
- [ ] **Task 5.1:** Add loading skeletons for Dashboard and Case Details
- [ ] **Task 5.2:** Implement form validation with error messages (React Hook Form + Zod)
- [ ] **Task 5.3:** Add responsive breakpoints and mobile layouts
- [ ] **Task 5.4:** Pixel-perfect comparison against Figma and adjustments
- [ ] **Task 5.5:** Accessibility audit (keyboard navigation, ARIA labels, focus states)

### Phase 6: Testing & Validation
- [ ] **Task 6.1:** Test full user flow: Register → Create Case → View Details → Fill Form
- [ ] **Task 6.2:** Test data persistence across page refreshes
- [ ] **Task 6.3:** Test edge cases (empty states, validation errors, long text)
- [ ] **Task 6.4:** Cross-browser testing (Chrome, Safari, Firefox)
- [ ] **Task 6.5:** Final QA and bug fixes

### Phase R: Hardening & Backend Readiness
- [ ] **Task R.1:** Align credential schema across client mocks, shared types, and server storage (email vs. username) and update payloads accordingly
- [ ] **Task R.2:** Implement password hashing and safe projections on user creation; ensure sensitive fields are never returned or logged
- [ ] **Task R.3:** Replace API response body logging with structured request metadata and debug-gated payload dumps
- [ ] **Task R.4:** Update Express error handling to avoid rethrowing, add startup rejection handling, and centralize logging
- [ ] **Task R.5:** Fix `queryClient` URL construction to use absolute `/api` paths and support configurable base URLs
- [ ] **Task R.6:** Document mock vs. production persistence strategy and scrub sensitive data from localStorage when backend is enabled
- [ ] **Task R.7:** Add automated tests covering auth flows, error paths, and the updated query client; expand manual smoke checklist post-hardening
