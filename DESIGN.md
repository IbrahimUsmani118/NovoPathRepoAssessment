# Design Document

## Problem

Architects must size elevator banks, door timings, and dispatch behavior **before** steel and MEP are fixed. Wrong assumptions cause unsafe crowding, excessive wait times, or costly retrofit.

This simulator answers: *“If we configure X floors, Y cars, and Z timing, how do hall calls play out over discrete time steps?”*

## Architecture (domain-driven modules)

```
config.json ──► loadConfig ──► Building + SafetyRules
                                    │
                    DispatchStrategy (Nearest | SCAN)
                                    │
                              Controller ◄── hall / car calls
                                    │
                              Engine (tick loop)
                                    │
                              Elevator state machines
```

### Elevator state machine

Each car is independent. A tick advances exactly one state transition edge:

`IDLE → MOVING → DOORS_OPENING → DOORS_OPEN → DOORS_CLOSING → (IDLE | MOVING)`

Movement does not occur while doors are open — mirroring real interlocks.

### Dispatch strategies (Strategy pattern)

| Strategy | When to use |
|----------|-------------|
| `NearestCarStrategy` | Low-rise, light traffic, simplest baseline |
| `ScanStrategy` | High-rise peak traffic; favors cars already traversing toward the call |

Swap via `dispatchStrategy` in config — no controller rewrite.

### Safety layer

`SafetyRules` centralizes architect-tunable limits:

- Floor within `[minFloor, totalFloors]`
- Capacity / weight metadata (extensible to full load tracking)
- `canMove()` guard aligned with door states

## Tool choice (Technologists)

| Option considered | Decision |
|-------------------|----------|
| TypeScript | Deferred — team velocity and zero build step for reviewers |
| React UI | Out of scope for core simulation; CLI + tests prove correctness first |
| External sim frameworks | Unnecessary dependency; problem is a small discrete-event loop |
| **Node.js + Jest** | **Selected** — native JSON config, fast tests, ubiquitous in tooling |

## Adaptability scenarios

1. **10-floor office → 50-floor residential**: change `config.highrise.json` only.
2. **Nearest → SCAN dispatch**: set `"dispatchStrategy": "scan"`.
3. **Slower doors for accessibility**: increase `doorOpenDurationTicks`.
4. **Future SSTF / zone dispatch**: implement `IDispatchStrategy` contract in `src/core/`.

## Execution (SDLC)

1. Types & contracts (`src/types`, strategy interface)
2. Unit tests for elevator FSM
3. Controller + safety integration tests
4. Config-driven demos for stakeholders
5. README / assessment mapping for reviewers
