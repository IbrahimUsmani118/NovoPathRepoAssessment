# Requirements Traceability

Product brief: **An architect firm needs a simulator to design a safe, compliant elevator system for a high-rise.**

| Requirement | Implementation | Verification |
|---------------|----------------|--------------|
| Model multiple elevators | `Building` spawns N cars from config | `controller.test.js` |
| Simulate movement over time | `Engine.step()` tick loop | `elevator.test.js` |
| Door cycle (safe boarding) | `Elevator` state machine: opening → open → closing | `elevator.test.js` |
| Hall calls (UP/DOWN) | `Controller.handleHallCall` | `controller.test.js` |
| In-car floor selection | `Controller.handleCarCall` | `controller.test.js` |
| Configurable building size | `config.json`, `config.highrise.json` | Manual / `npm start` |
| Pluggable dispatch algorithms | `NearestCarStrategy`, `ScanStrategy` | `scanStrategy.test.js` |
| Safety / compliance gates | `SafetyRules` (floor bounds, door interlocks, capacity) | `safety.test.js` |
| Adapt to design changes without rewrite | JSON config + strategy swap | `README.md`, `DESIGN.md` |

## Non-functional (SDLC)

- **Automated tests**: `npm test` (Jest)
- **Repeatable demo**: `npm start`, `npm run demo:highrise`
- **Documentation**: `README.md`, `DESIGN.md`, `ASSESSMENT.md`
