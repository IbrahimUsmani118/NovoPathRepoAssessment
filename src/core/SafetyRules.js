const { ElevatorState } = require('../types');

/**
 * Safety checks architects can tune via config — models code compliance gates
 * before changing physical plant (cars, speeds, capacity).
 */
class SafetyRules {
  constructor(buildingConfig, elevatorConstraints) {
    this.minFloor = buildingConfig.minFloor ?? 1;
    this.maxFloor = buildingConfig.totalFloors;
    this.maxCapacity = elevatorConstraints.maxCapacity;
    this.maxWeightLbs = elevatorConstraints.maxWeightLbs;
  }

  assertValidFloor(floor) {
    if (!Number.isInteger(floor)) {
      throw new Error(`Floor must be an integer, received: ${floor}`);
    }
    if (floor < this.minFloor || floor > this.maxFloor) {
      throw new Error(
        `Floor ${floor} is out of range [${this.minFloor}, ${this.maxFloor}]`,
      );
    }
  }

  canMove(elevator) {
    const blockedStates = [
      ElevatorState.DOORS_OPEN,
      ElevatorState.DOORS_OPENING,
      ElevatorState.DOORS_CLOSING,
    ];
    return !blockedStates.includes(elevator.state);
  }

  canBoard(elevator, passengerCount = 1) {
    const load = elevator.passengerCount ?? 0;
    return load + passengerCount <= this.maxCapacity;
  }
}

module.exports = { SafetyRules };
