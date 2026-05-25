# NovoPath Assessment Mapping

Repository: [NovoPathRepoAssessment](https://github.com/IbrahimUsmani118/NovoPathRepoAssessment)

This document maps the solution to the evaluation pillars from the technologist brief.

---

## Product

**Brief:** Architect firm designing a high-rise; build an elevator simulator for a **safe and compliant** system.

**Delivered:**

- Multi-car, multi-floor discrete-event simulation
- Documented door interlocks and floor validation (`SafetyRules`)
- High-rise profile (`config.highrise.json`) — 50 floors, 6 cars, SCAN dispatch
- Runnable scenarios for design reviews (`npm start`, `npm run demo:highrise`)

---

## Technologists — “Best tool for the problem”

We optimized for **clarity, testability, and config-driven iteration** — what architects need in early design.

| Choice | Rationale |
|--------|-----------|
| **Node.js (JavaScript)** | No compile step; JSON config is first-class; easy for reviewers to run |
| **Jest** | Fast feedback on state machine edge cases |
| **Plain modules (no framework)** | Simulation is not a web app; avoiding React/Express reduces noise |
| **JSON building profiles** | Architects change floors/cars/timing without redeploying code |

See `DESIGN.md` for rejected alternatives (TypeScript overhead, UI-first approach).

---

## Execution — “Right product, built right”

| Practice | Evidence |
|----------|----------|
| Requirements traceability | `REQUIREMENTS.md` |
| Automated regression tests | `npm test` — elevator FSM, controller, safety, SCAN |
| Separation of concerns | `models/`, `core/`, `simulation/` |
| Repeatable demo output | `src/index.js`, `src/demo.js` |

---

## Adaptability — “Surprises and mitigations”

| Scenario | Mitigation in code |
|----------|-------------------|
| Floor count changes | `config.json` / `config.highrise.json` |
| More elevators | `numberOfElevators` in config |
| Peak vs off-peak dispatch | Swap `nearest` ↔ `scan` strategy |
| Slower door / travel times | `doorOpenDurationTicks`, `travelTimePerFloorTicks` |
| New algorithm requested | Add class under `src/core/`, wire in `createSimulation.js` |

---

## Mastery — “Familiarity with tools”

- **State machines:** explicit `ElevatorState` enum and tested transitions
- **Strategy pattern:** `NearestCarStrategy`, `ScanStrategy`
- **Discrete-event simulation:** `Engine` tick loop
- **Domain language:** hall calls, car calls, direction, compliance rules

---

## Quick start for reviewers

```bash
git clone git@github.com:IbrahimUsmani118/NovoPathRepoAssessment.git
cd NovoPathRepoAssessment   # or elevator-simulator if nested
npm install
npm test
npm start
npm run demo:highrise
```
