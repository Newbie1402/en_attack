# 08 — Progress / checkpoint

Status: Phases 00–09 have working implementation slices; strategic combat extension is now integrated; the remaining completion gates are human art/provenance
approval and optional wall-clock memory profiling. Phase 10 automated QA and Phase 11 local packaging now pass.

| Phase | Status | Evidence |
|---|---|---|
| 00 Foundation | PASS | 2026-11-28: Vite/React/TS app, Phaser lifecycle canvas, route smoke, Zod boundary contract, scripts, CI and lockfile implemented. `npm ci` exit 0; `npm run lint` exit 0; `npm run format:check` exit 0; `npm run typecheck` exit 0; `npm test` exit 0 (1 file / 2 tests); `npm run build` exit 0; `npm run test:e2e -- smoke` exit 0 (1 passed in Chromium). Build emitted a non-blocking large Phaser chunk warning. `npm ci` reported 3 high npm audit findings for later security review. |
| 01 Math | PASS | 2026-11-28: allowlisted math.js AST -> immutable IR, bounded evaluator, origin/domain validation, adaptive sampler, canonical polynomial aliases and behavioral quota registry. `npm test -- math` exit 0 (8 tests); full `npm run verify` exit 0. |
| 02 Simulation | PASS | 2026-11-28: pure board transforms, immutable fixed-step state, typed commands/events, deterministic occupancy, sampled projectile sweep, moving enemy/obstacle contacts, hearts, pause and replay. `npm test -- simulation` exit 0 (6 tests); full `npm run verify` exit 0. |
| 03 Vertical slice | PASS | 2026-11-28: GameSession RAF owner, Phaser battlefield renderer, React formula HUD/Start/Fire/Retry bridge, real L1 test wave and procedural swallow/enemy/board art. `npm run test:e2e` exit 0 (smoke + gameplay, 2 passed); real screenshots at `docs/screenshots/vertical-slice-1440.png` and `vertical-slice-1280.png`; `npm run verify` exit 0. |
| 04 Economy | IN PROGRESS | Headless economy fixtures and browser shop gate pass; move-mode UX and full pickup animation acceptance remain. |
| 05 Skills | IN PROGRESS | Headless skill fixtures and browser activation gate pass; active-timer/drop-pity presentation remains. |
| 06 Waves | IN PROGRESS | Authored L1–L4 configs, wave fixtures and browser clock gate pass; reproducible six-level win/loss scripts remain. |
| 07 Boss | IN PROGRESS | Quota/boss fixtures and L6 browser route gate pass; complete browser strategy/threshold acceptance remains. |
| 08 Art | PASS WITH HUMAN APPROVAL OPEN | Packs 01–06 load as runtime candidates; browser visual evidence and asset provenance docs are recorded. |
| 09 Campaign | IN PROGRESS | Versioned save, unlock-on-win wiring, sandbox, bestiary and settings routes pass unit/browser checks; full campaign replay proof remains. |
| 10 QA | PASS WITH PROFILE LIMITATION | Verify, full browser suite, audit, CSP/container smoke and 10-minute simulated cap profile pass; wall-clock memory trend remains unmeasured. |
| 11 Release | PASS (LOCAL) | Non-root Nginx container, `/healthz`, deep-route fallback, immutable asset cache and security headers pass locally. |
| 12 Strategic combat extension | PASS (SLICE) | Multi-phase scheduler, deterministic defender reroll, shield/fire/witch roles, wall-jumper/ice-guard enemies and browser HUD coverage pass; full long-term balance/playtest remains open. |
| 13 Menu and collection-surface polish | PASS (SLICE) | Landing, campaign icons/progress, bestiary portraits/filter, settings profile/reset, skip link and favicon integrated; desktop/mobile browser evidence and local-asset checks pass. |

## Append for each execution
- Date, phase, status (IN PROGRESS / PASS / BLOCKED), scope and changes.
- Inputs/specs read; decisions/ADR IDs.
- Commands actually run + exit status and key output; screenshots/test report paths.
- Acceptance IDs verified; failed/skipped checks and reason.
- Known limitations, asset status, next exact task; no false green.

## 2026-11-28 — Phase 00 Foundation — PASS

- Inputs: `AGENTS.md`, `SUPER_PROMPT.md`, `.codex/01`–`.codex/11`, and all three reference PNGs.
- Scope: establish the Vite/React/strict TypeScript application boundary, Phaser mount/dispose smoke,
  routes, Tailwind entry, Zustand/Zod/math.js dependency baseline, tests, CI and README.
- Changes: added `package.json`/`package-lock.json`, Vite/TypeScript/ESLint/Prettier/Vitest/Playwright
  configs, route shell, local procedural garden/bird art, Phaser foundation scene, Zod level contract,
  unit/e2e smoke tests, CI and `README.md`.
- Decisions: D13 records the pinned dependency baseline; D14 records the foundation's framework split.
- Evidence: `npm ci` 0; `npm run lint` 0; `npm run format:check` 0; `npm run typecheck` 0;
  `npm test` 0 (2 tests); `npm run build` 0; `npm run test:e2e -- smoke` 0 (1 Chromium test).
- Acceptance: Phase 00 app boot, route skeleton, one Phaser canvas, strict checks and browser smoke passed.
- Known limitations: combat/editor remain Phase 01–03 work; npm audit reports 3 high findings; build warns
  about Phaser's initial chunk size; visual concept-fidelity review is not yet a Phase 08 gate.
- Next exact task: implement Phase 04 nest production, collectible pickup lifecycle and unit shop/move HUD.

## 2026-11-28 — Phases 01–03 — PASS

- Phase 01 inputs: `.codex/02-MATH-ENGINE.md`, foundation and M01–M04 fixtures. Changes: parser
  preflight bounds, math.js parse-only allowlist, immutable expression IR, finite evaluator, shared
  trajectory sampler, canonical polynomial aliases, behavioral matching and immutable bucket registry.
  Acceptance: M01–M04 and Q01-style alias/domain tests pass (8 math tests).
- Phase 02 inputs: phase 01 engine and `.codex/03-ARCHITECTURE.md` tick/collision contract. Changes:
  board world/screen transform, config-driven unit/enemy balance, command/event simulation, swept
  projectile contacts, obstacle ordering, breach/hearts and deterministic replay. Acceptance: C01/C03,
  E01/E02 and W01-style headless fixtures pass (6 simulation tests).
- Phase 03 inputs: phase 02 simulation and `.codex/04-UI-ART-DIRECTION.md`. Changes: fixed-step
  `GameSession`, Phaser presentation, React HUD/editor bridge, L1 one-wave start/fire/retry flow and
  original local vector/procedural garden art. Acceptance: gameplay Playwright flow passed, one canvas
  asserted, screenshots manually inspected at 1440×900 and 1280×720.
- Commands actually run: `npm ci` 0; `npm run verify` 0 (lint, format, typecheck, 16 Vitest tests,
  production build); `npm run test:e2e` 0 (2 Chromium tests). Build still reports a non-blocking Phaser
  chunk-size warning. No fake win or static screenshot is used as gameplay.
- At the Phase 00 checkpoint, economy, skills, authored waves, boss, save/settings and final art/audio
  were not implemented yet. Current procedural art is a foundation style pass, not final Phase 08 concept approval.
- Next exact task: implement Phase 04 nest production, collectible pickup lifecycle and unit shop/move HUD.

## 2026-11-28 — Economy, tactics, waves, boss and campaign continuation — IN PROGRESS

- Inputs: existing Phase 01–03 implementation plus `.codex/01`–`.codex/11`; no new owner decisions.
- Scope: expose the already-built economy/skill/wave/boss domain through targeted browser gates; add
  versioned bounded local save recovery and next-level unlock wiring; replace sandbox, bestiary and
  settings placeholders with small working routes; add original local SVG lab preview and route tests.
- Changes: added `src/game/application/save.ts` with Zod validation and immutable win progression,
  `save.test.ts`, `SettingsPage`, `SandboxPage`, `BestiaryPage`, campaign save-aware links, match-win
  persistence, and responsive styles. Added campaign/route and phase-gate Playwright coverage.
- Decisions: D17 records the bounded local save format; D18 records sandbox reuse of the math engine
  without campaign side effects; D19 records the current art gate remains open.
- Evidence already run: `npm test` exit 0 (8 files / 26 tests); `npm run test:e2e` exit 0 (7 Chromium
  tests, including economy, skills, waves, boss route, campaign, sandbox, settings and gameplay).
  Browser output includes only React Router future-flag warnings. Latest screenshots remain at
  `docs/screenshots/vertical-slice-1440.png` and `docs/screenshots/vertical-slice-1280.png`.
- Final code gate: `npm run verify` exit 0 (lint, format check, strict typecheck, 26 Vitest tests and
  production build). Build still emits the non-blocking Phaser bundle-size warning.
- Acceptance verified: malformed local save recovers; L1 win unlocks L2 in pure logic; shop and skill
  controls observe running/energy state; authored waves start through the fixed clock; L6 exposes its
  tactical route; sandbox uses the same validator/sampler; settings survive reload.
- Not claimed: move-mode UI, complete pickup animation/drop-pity presentation, six-level solvability
  scripts, final sprite/audio asset review, 10-minute profiling, CSP production smoke, Docker image or
  release-candidate status. Npm audit still reports high findings and the Phaser bundle warning remains.
- Next exact task: finish Phase 04–07 interaction details and reproducible authored-level scripts before
  attempting Phase 08/10 gates.

## 2026-11-28 — Visual overhaul first slice — IN PROGRESS

- Inputs: visual overhaul brief, existing Phase 00–09 implementation, `.codex/01`–`.codex/11`, three
  reference PNGs and the new `.codex/12`–`.codex/17` design/QA records.
- Scope: dedicated gameplay viewport, Vietnamese game HUD, local seasonal SVG art, event-driven combat
  feedback, visible nest pickup collection, formula shortcuts and player-facing lifecycle controls.
- Changes: `src/gameplay.css`, `BattlefieldPage`, `PhaserBattlefieldCanvas`, local `public/assets`, browser
  visual/pickup specs and before/after QA captures. Simulation contracts remain the single source of truth.
- Decisions: D20–D22 in `.codex/09-DECISIONS.md` record fixed viewport composition, local Phaser art and
  pickup-first pointer priority.
- Evidence: `npm run verify` exit 0 (lint, format check, strict typecheck, 26 Vitest tests and build);
  `npm run test:e2e` exit 0 (9 Chromium tests). Visual captures were inspected at 1920×1080, 1440×900,
  1366×768 and 1280×720, plus winter and real nest-pickup flows. The pickup flow observed energy 150 →
  175 only after clicking the visible pickup.
- Not claimed: final commissioned atlases/audio, full animation state coverage, detailed reward metrics,
  measured performance profile, CSP/security audit or release packaging. See `.codex/17-POLISH-PROGRESS.md`
  for the V01–V11 visual gate status.
- Next exact task: complete the remaining V04–V09 lifecycle/animation states, then execute V10 menu/audio
  and V11 performance/security gates.

## 2026-11-28 — V3 strategic combat evolution — IN PROGRESS

- Inputs: V3 brief plus `.codex/18`–`.codex/25`; existing source, tests, branch history and baseline
  screenshots were reconciled before editing. V3 supersedes the visible manual Fire loop with automatic
  fixed-step attacks while retaining a compatibility command for old callers.
- Changes: per-unit formula assignment/ownership, automatic scheduling and attack states; explicit tile
  placement and relocation cost/cooldown; shield/armor/health defense pipeline; rabbit/turtle/wolf local
  art; placement/selection/health-bar feedback; Vietnamese typography and V3 browser evidence paths.
- Evidence at checkpoint: targeted V3 tests 6 passed; existing simulation tests 20 passed; targeted browser
  placement, pickup, visual, wave, boss and skill flows passed. Final `npm run verify` and full E2E are still
  pending after the last interaction and screenshot changes.
- Not claimed: final commissioned atlases/audio, native drag/drop transfer, complete six-level strategy
  solvability proof, stress/performance profile, CSP/security audit, Docker/deployment or merge.

## 2026-11-28 — V3 implementation slice verification — PASS

- `npm run verify` exit 0: lint, Prettier check, strict typecheck, 9 Vitest files / 32 tests and production
  build. Build retains the non-blocking Vite warning for the 2,243 kB minified Phaser chunk.
- `npm ci` exit 0 from the updated lockfile; npm reports the same 2 moderate React Router advisories.
- `npm run test:e2e` exit 0: 10 Chromium tests. The placement capture was rerun after a 500 ms Phaser
  settle and passed; screenshot evidence is under `artifacts/visual-qa/v3-after/` with the prior baseline
  under `artifacts/visual-qa/v3-before/`.
- Visual review inspected auto-combat projectile state, exact-tile placement, mixed turtle/boar defenses and
  winter responsive treatment. No blocker observed. React Router future-flag and Node deprecation warnings
  remain informational.
- Exit gate status: V3 formula/ownership/automatic-combat/placement/relocation/enemy-defense slice passes;
  full art/audio, stress/security, deployment and merge gates remain open and are not claimed. `npm audit
  --omit=dev` reports 2 moderate React Router advisories after upgrading from 6.30.1 to 6.30.6; the
  remaining suggested fix is a breaking React Router 7 migration and is deferred.

## 2026-11-28 — Asset production and integration continuation — IN PROGRESS

- Inputs: shared-chat master prompt for full asset pack/integration, existing asset pipeline docs, current
  local SVG inventory, Phaser loader, V3 screenshots and test baseline.
- Changes: added `public/assets/manifests/*.json`, `docs/asset-inventory.md`, `.codex/26`–`.codex/33`,
  a typed runtime asset manifest, manifest path checker and generated Pack 01 visual-development preview.
  Phaser now preloads only the typed local runtime subset; pending atlas/audio/per-skill art is explicit.
- Evidence: `npm run assets:check` exit 0 (27 entries); `npm run verify` exit 0 (33 Vitest tests and
  production build); `npm run test:e2e` exit 0 (10 Chromium tests) after a dedicated 4173 server was
  used because a separate user Vite process held the project lock at 5173. Existing V3 visual captures
  were regenerated by that suite; warnings remain React Router future flags and Node deprecations.
- Not claimed: final atlases, per-skill illustrations, audio, long-session profile, CSP audit or owner
  visual approval. The generated contact sheet is a reference artifact only.

## 2026-11-28 — Pack 01 art-director handoff — IN PROGRESS

- Inputs: response from the shared SnowGraph art chat, downloaded Pack 01 handoff text and contact-sheet
  evidence, plus `.codex/26`–`.codex/34` and the current runtime asset inventory.
- Changes: preserved `.codex/34-PACK01-SWALLOW-HANDOFF.md` and
  `artifacts/asset-preview/pack-01-swallow-contact-sheet-v1.jpg`; updated `.codex/09`, `.codex/32`,
  `.codex/33` and `docs/asset-inventory.md` with the handoff classification and missing-file blocker.
- Evidence: `npm run verify` exit 0; lint, Prettier, `npm run assets:check` (`27 entries; 27 unique ids`),
  strict typecheck, 10 Vitest files / 33 tests, and production build all passed. The build retained the
  existing non-blocking 2,243.26 kB minified chunk warning.
- Acceptance: handoff is documented, visual evidence is stored, and the runtime remains runnable without
  requesting absent PNGs. No production-art or browser animation acceptance is claimed.
- Blocker: the handoff names 18 PNG/atlas outputs but only the contact sheet and documentation were
  transferred; no individual RGBA frames are present in `public/assets/characters/swallows/`.
- Next exact task: obtain the actual PNG files, validate dimensions/alpha/anchors, integrate one atlas per
  swallow variant, run browser visual QA on spring and winter, and send the evidence back for Pack 02 review.

## 2026-11-28 — Full six-pack runtime candidate integration — PASS WITH OPEN ART GATES

- Inputs: received full bundle from the shared art chat; 126 files including 78 PNG and 10 WAV, plus per-pack
  manifests, task notes and offline validation. `integration/ALL-PACKS-VALIDATION.txt` records offline PASS for
  Packs 01–06 and explicitly does not claim repository, Phaser, visual, licensing or performance approval.
- Changes: integrated authored swallow pose sheets/portraits, enemy idle art, seasonal tiles/scenic strips, nest,
  pickups, projectiles, VFX, UI skins and local audio in `src/presentation/assets/assetManifest.ts` and
  `PhaserBattlefieldCanvas`. Added event-driven cosmetic pose/effect/audio feedback, typed loader branches,
  terrain rendering, CSS panel/button skins, pack-manifest file validation and repository handoff docs.
- Evidence: `npm run lint` exit 0; `npm run format:check` exit 0; `npm run assets:check` exit 0 (`27 base entries`,
  `7 pack manifests checked`); `npm run typecheck` exit 0; `npm test` exit 0 (10 files / 34 tests); `npm run build`
  exit 0; `npm run test:e2e` exit 0 (10 Chromium tests). Browser screenshots were regenerated and visually inspected
  at 1440×900 for spring and winter. Build retains the non-blocking Phaser chunk warning; browser output has only
  React Router future-flag and Node deprecation warnings.
- Acceptance: authored runtime files load through Phaser, simulation remains the authority for projectiles/damage,
  no screenshot is used as a game background, and existing gameplay/economy/pickup/wave routes remain green.
- Not claimed: owner visual sign-off, final production art, rights/licensing review, 10-minute performance profile,
  CSP/security audit, or release packaging. `npm audit --omit=dev` remains deferred with two moderate Router advisories.
- Next exact task: run the remaining visual art acceptance and performance/security gates, then land this integration
  on a new feature branch PR after reviewing the binary diff.

## 2026-11-28 — Phase 10–11 QA and release hardening — PASS WITH HUMAN GATES OPEN

- Inputs: merged six-pack runtime candidate, Phase 10 matrix, deployment specification and remaining blockers.
- Changes: settings now control mute/reduced motion/hints in gameplay; Escape cancels board modes or toggles pause;
  added deterministic 36,000-tick simulation cap profile, `docs/qa-report.md`, React Router 7.18.7 security upgrade,
  Playwright external-base-URL support, and a non-root Nginx production container with CSP/security headers.
- Evidence: `npm ci` completed in Docker; `npm audit --omit=dev` exit 0 (0 vulnerabilities); simulation profile pass
  (36,000 ticks, 110.13 ms, 330 events, caps respected); `docker build -t snowgraph:local .` exit 0; container
  `/healthz`, `/play/L6`, headers and `uid=101(nginx)` pass; full Playwright suite against the container exit 0
  (11/11); local source verify remains green after the Router upgrade.
- Acceptance: A01/A02 settings and Escape paths are implemented, R01 caps are exercised in deterministic simulation,
  R02 CSP/deep route/local asset smoke passes, and Phase 11 packaging is reproducible locally.
- Not claimed: final owner visual/provenance approval or a ten-wall-clock-minute browser memory trend. Those are
  explicit human/optional follow-up gates, not converted into false green evidence.
- Next exact task: review the QA report and land this hardening branch through a green PR into `main`.

## 2026-11-28 — Strategic combat evolution — PASS (SLICE)

- Inputs: owner request for multiple in-match enemy phases, roster rolling, original defender abilities and
  later-map enemy abilities; existing `.codex/01`–`.codex/11`, `.codex/18`–`.codex/35`, source and reference
  visuals were reconciled before editing.
- Changes: added typed `WavePhase` scheduling with clear/intermission gating; authored 2–3 phases across
  L1–L6; added deterministic `Đổi đội hình` energy roll; added Én khiên guard charge, Én lửa burn,
  Én phù thủy hex, Kẻ nhảy tường lane jump and Vệ binh băng shield/freeze resistance. Added original local
  SVG fallback art, Phaser projectile/status markers, bestiary entries and browser HUD coverage.
- Evidence: `npm run verify` exit 0; 12 Vitest files / 40 tests passed; asset check reports 27 base entries
  and 7 pack manifests; production build exit 0; targeted phase E2E 7/7 passed; full Playwright suite 12/12
  passed against the branch server on port 4174. `artifacts/visual-qa/strategic/defender-roll-1440x900.png`
  was captured and inspected for the new roster. Build retains the known non-blocking Phaser chunk warning.
- Acceptance: phase 1 cannot open phase 2 until its enemies/projectiles clear; final victory remains gated by
  the final phase; reroll charges once; shield blocks a breach; fire/witch statuses and both enemy abilities
  are simulation-owned and deterministic.
- Not claimed: final balance/playtest approval, full six-level reproducible strategy scripts, owner visual
  sign-off or a wall-clock memory trend. The new SVGs are local runtime fallbacks and remain subject to the
  existing visual/provenance gate.
- Next exact task: inspect the staged diff, run the branch pre-push checks, then open a green PR into `main`.

## 2026-11-28 — Menu and collection-surface polish — PASS (SLICE)

- Inputs: owner screenshots for landing, campaign and bestiary; `.codex/04`, `.codex/15`, `.codex/16`,
  `.codex/23`, `.codex/29`, `.codex/31`, `.codex/35`; existing React route shell and local asset manifest.
- Changes: replaced campaign text-only nodes with local portraits, locks, connectors and progress; replaced
  bestiary dots with local portraits and enemy/defender filters; upgraded landing with the approved local
  swallow portrait, product-story sections and favicon; upgraded settings with grouped toggles, local-save
  summary and confirmed reset; added skip-link accessibility affordance. Added `.codex/36`, save reset coverage,
  menu E2E assertions, corrected a readiness race in the Escape acceptance test, and screenshot evidence under
  `artifacts/visual-qa/menu-polish/`.
- Evidence: `npm run verify` exit 0 (`lint`, `format:check`, `assets:check`, `typecheck`, 12 files / 40 Vitest
  tests and production build); full Playwright suite exit 0 with 13/13 passing serially against the branch Vite
  server on port 4174; direct browser inspection confirmed landing, campaign, bestiary and settings surfaces.
  New menu E2E captures desktop 1440×900 and settings 390×844; local asset response failures were 0. A parallel
  six-worker browser attempt was not counted because Chromium failed to launch with macOS `mach_port` permission
  errors before any test ran.
- Acceptance: no gameplay simulation or Phaser ownership changed; route surfaces use local art only; reset
  returns to Zod-validated `defaultSave` only after confirmation; mobile settings layout stacks cleanly.
- Not claimed: final owner visual sign-off, commissioned animation atlases or a full mobile gameplay pass.
- Next exact task: inspect the binary screenshot diff, then open and merge the feature PR.

## 2026-11-28 — Visual concept overhaul — PASS (slice)

- Inputs: owner visual-overhaul request, `references/gameplay-concept-01.png`,
  `references/gameplay-concept-02.png`, `references/mascot-original.png`, existing Pack 01–06 local assets,
  and the shared art-direction review for the Spring Garden vertical slice.
- Changes: skinned the gameplay HUD, unit rail, tactical bag, trajectory lab and result card with local
  Pack 06 wood/parchment/button/heart assets while retaining semantic DOM controls; enlarged authored swallow
  and enemy sprites from board-cell scale, added y-aware presentation depth, enlarged projectiles and hit/defeat
  VFX, strengthened projectile trails, and added a wood-framed board. Spring now uses the local garden backdrop
  and sky color instead of the mislabeled snow-heavy spring scenic strip; winter keeps its seasonal scenic strip.
  Updated `public/assets/manifests/ui.json` to report the runtime-candidate UI skin honestly.
- Evidence: `npm run verify` exit 0 (`lint`, `format:check`, `assets:check`, strict `typecheck`, 12 Vitest files /
  40 tests, production build); final Playwright suite exit 0 with 13/13 Chromium tests serially against
  `http://127.0.0.1:4174`; final captures under `artifacts/visual-qa/v3-after/` were visually inspected at
  1440×900 for Spring and Winter plus responsive desktop sizes. The initial sandbox Chromium run was not counted
  because macOS denied its `mach_port`; the permissioned reruns passed. `npm audit --omit=dev` was attempted but
  the registry request failed DNS resolution, so no audit result is claimed.
- Acceptance: gameplay simulation/math/economy ownership is unchanged; formula assignment, placement, phase,
  pickup, menu and winter routes remain green; all displayed art remains local and the approved swallow silhouette
  is preserved. Known Vite warning: Phaser remains a large single bundle.
- Not claimed: final owner visual/provenance approval, commissioned nine-slice UI atlases, full mobile gameplay
  acceptance, long-session memory profiling or a successful networked dependency audit.
- Next exact task: review this branch diff, create the feature PR, and merge only after the PR checks remain green.

## 2026-11-28 — Passive unit combat taxonomy — PASS (SLICE)

- Inputs: owner clarification that only long-range projectile units use mathematical formulas, plus the shared
  ChatGPT gameplay contract `ranged_formula` / `passive_guard` / `passive_trap` / `producer`.
- Changes: added behavior-driven unit balance metadata; kept snow, frost, heavy, fire and witch formula-owned;
  made shield formula-free with same-lane swept contact interception and shared breach cooldown; added the
  single-use Én mìn with arming, swept trigger detection, deterministic AoE target ordering, existing shield/
  armor/health damage resolution, typed mine/shield events and atomic mine consumption. Added local mine SVG,
  L2 shop access, bestiary entry, passive Unit Detail Panel and Phaser feedback. Health bars now render in a
  dedicated depth-10 graphics layer so enlarged enemy sprites cannot cover them.
- Evidence: `npm run verify` exit 0 (`lint`, `format:check`, asset check with 27 base entries and 7 pack manifests,
  strict typecheck, 13 Vitest files / 43 tests, production build). Direct targeted simulation tests passed 3/3 and
  strategic/v3 regression tests passed 13/13. Chrome direct inspection of `/play/L2` showed the Én mìn card,
  successful placement, selection and passive panel text `Không cần công thức`; the Bách khoa route showed Én mìn.
  The new Playwright suite could not launch Chromium in this sandbox because macOS denied the headless
  `mach_port_rendezvous` bootstrap before any test assertion; no browser assertion is counted as passed from that run.
- Acceptance: passive units never enter formula ownership, never emit mathematical projectiles, mine damage does
  not consume `Double Damage`, high-speed trigger detection uses swept segments, and existing ranged formula tests
  remain green. The mine SVG is an original local runtime candidate, not a claim of final commissioned animation art.
- Not claimed: full automated Playwright pass in this restricted runner, final balance/playtest approval, production
  mine animation atlas, long-session profiling or owner visual sign-off. `.idea/vcs.xml` remains unrelated and untracked.
- Next exact task: review the feature diff, commit on `feat/passive-unit-mechanics`, open the PR, and merge only
  after the remote checks are green.
