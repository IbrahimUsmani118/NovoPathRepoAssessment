const { Direction, ElevatorState } = require('../types');

class Elevator {
  constructor(id, constraints, startFloor = 1) {
    this.id = id;
    this.constraints = constraints;
    this._currentFloor = startFloor;
    this._direction = Direction.NONE;
    this._state = ElevatorState.IDLE;
    this._destinations = [];
    this._stateTicks = 0;
    this._travelTicksRemaining = 0;
  }

  get currentFloor() {
    return this._currentFloor;
  }

  get direction() {
    return this._direction;
  }

  get state() {
    return this._state;
  }

  get constraintsConfig() {
    return this.constraints;
  }

  get destinations() {
    return [...this._destinations];
  }

  addDestination(floor, safetyRules) {
    if (safetyRules) {
      safetyRules.assertValidFloor(floor);
    }

    if (!this._destinations.includes(floor)) {
      this._destinations.push(floor);
      this._destinations.sort((a, b) => a - b);
    }
    if (this._state === ElevatorState.IDLE) {
      this._beginMovingIfNeeded();
    }
  }

  tick() {
    switch (this._state) {
      case ElevatorState.IDLE:
        this._beginMovingIfNeeded();
        break;
      case ElevatorState.MOVING:
        this._tickMoving();
        break;
      case ElevatorState.DOORS_OPENING:
        this._state = ElevatorState.DOORS_OPEN;
        this._stateTicks = 0;
        break;
      case ElevatorState.DOORS_OPEN:
        this._stateTicks += 1;
        if (this._stateTicks >= this.constraints.doorOpenDurationTicks) {
          this._state = ElevatorState.DOORS_CLOSING;
        }
        break;
      case ElevatorState.DOORS_CLOSING:
        this._state = ElevatorState.IDLE;
        if (this._destinations.length === 0) {
          this._direction = Direction.NONE;
        }
        this._beginMovingIfNeeded();
        break;
      default:
        break;
    }
  }

  _nextDestination() {
    if (this._destinations.length === 0) {
      return null;
    }

    if (this._direction === Direction.UP) {
      const upward = this._destinations.find((f) => f >= this._currentFloor);
      if (upward !== undefined) {
        return upward;
      }
    }

    if (this._direction === Direction.DOWN) {
      const downward = [...this._destinations]
        .reverse()
        .find((f) => f <= this._currentFloor);
      if (downward !== undefined) {
        return downward;
      }
    }

    return this._destinations.reduce((best, floor) =>
      Math.abs(floor - this._currentFloor) <
      Math.abs(best - this._currentFloor)
        ? floor
        : best,
    );
  }

  _beginMovingIfNeeded() {
    const next = this._nextDestination();
    if (next === null) {
      return;
    }

    if (next === this._currentFloor) {
      this._removeDestination(next);
      this._state = ElevatorState.DOORS_OPENING;
      this._stateTicks = 0;
      return;
    }

    this._direction =
      next > this._currentFloor ? Direction.UP : Direction.DOWN;
    this._state = ElevatorState.MOVING;
    this._travelTicksRemaining = this.constraints.travelTimePerFloorTicks;
  }

  _tickMoving() {
    this._travelTicksRemaining -= 1;
    if (this._travelTicksRemaining > 0) {
      return;
    }

    const target = this._nextDestination();
    if (target === null) {
      this._state = ElevatorState.IDLE;
      this._direction = Direction.NONE;
      return;
    }

    if (this._currentFloor < target) {
      this._currentFloor += 1;
      this._direction = Direction.UP;
    } else if (this._currentFloor > target) {
      this._currentFloor -= 1;
      this._direction = Direction.DOWN;
    }

    this._travelTicksRemaining = this.constraints.travelTimePerFloorTicks;

    if (this._currentFloor === target) {
      this._removeDestination(target);
      this._state = ElevatorState.DOORS_OPENING;
      this._stateTicks = 0;
    }
  }

  _removeDestination(floor) {
    this._destinations = this._destinations.filter((f) => f !== floor);
  }
}

module.exports = { Elevator };
