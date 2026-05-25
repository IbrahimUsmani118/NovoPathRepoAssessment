# Elevator Simulator — NovoPath Assessment

Simulation for an **architect firm** planning a **high-rise elevator system**: multiple cars, configurable floors, door cycles, dispatch algorithms, and safety checks — without committing to physical plant too early.

**Remote:** `git@github.com:IbrahimUsmani118/NovoPathRepoAssessment.git`

| Reviewer doc | Purpose |
|--------------|---------|
| [ASSESSMENT.md](./ASSESSMENT.md) | Maps solution to NovoPath evaluation pillars |
| [REQUIREMENTS.md](./REQUIREMENTS.md) | Requirement → code → test traceability |
| [DESIGN.md](./DESIGN.md) | Architecture, tool choices, adaptability |

---

## Quick start

```bash
npm install
npm test
npm start
npm run demo:highrise
```

High-rise profile (50 floors, 6 cars, SCAN dispatch):

```bash
node src/demo.js --config config.highrise.json
```

---

## Project layout

```
elevator-simulator/
├── config.json              # Standard 10-floor office profile
├── config.highrise.json     # 50-floor tower profile
├── src/
│   ├── types/               # Direction, ElevatorState
│   ├── models/              # Elevator, Building
│   ├── core/
│   │   ├── Controller.js
│   │   ├── SafetyRules.js
│   │   ├── NearestCarStrategy.js
│   │   ├── ScanStrategy.js
│   │   └── loadConfig.js
│   └── simulation/
│       ├── Engine.js
│       └── createSimulation.js
└── tests/
```

---

## Configuration (adaptability)

Edit JSON only — no code change needed for:

- `totalFloors`, `numberOfElevators`
- `maxCapacity`, `maxWeightLbs`
- `doorOpenDurationTicks`, `travelTimePerFloorTicks`
- `dispatchStrategy`: `"nearest"` | `"scan"`

Example (`config.highrise.json`):

```json
{
  "building": { "totalFloors": 50, "numberOfElevators": 6 },
  "dispatchStrategy": "scan"
}
```

---

## Elevator state machine (safety)

Cars cannot move while doors are open:

`IDLE → MOVING → DOORS_OPENING → DOORS_OPEN → DOORS_CLOSING → IDLE`

`SafetyRules` rejects invalid floor requests before they enter a car’s queue.

---

## Dispatch strategies

| Strategy | Config value | Best for |
|----------|--------------|----------|
| Nearest car | `nearest` | Smaller buildings, baseline |
| SCAN | `scan` | High-rise peak traffic |

Add a new file under `src/core/` and register it in `createSimulation.js`.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Jest — FSM, controller, safety, SCAN |
| `npm start` | Standard building scenario |
| `npm run demo:highrise` | 50-floor peak traffic demo |

---

## Evaluation pillars (summary)

- **Technologists:** Node.js + Jest — minimal stack, JSON-driven design iterations  
- **Execution:** Tests + requirements matrix + runnable demos  
- **Adaptability:** Config profiles + pluggable dispatch strategies  
- **Mastery:** State machine, strategy pattern, discrete-event engine  
- **Product:** Safe door cycle, bounds checking, multi-car high-rise modeling  

Full mapping: [ASSESSMENT.md](./ASSESSMENT.md)
