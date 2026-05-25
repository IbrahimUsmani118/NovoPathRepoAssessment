const { Direction } = require('../types');

class Controller {
  constructor(building, dispatchStrategy, safetyRules) {
    this.building = building;
    this.dispatchStrategy = dispatchStrategy;
    this.safety = safetyRules;
  }

  handleHallCall(floor, direction) {
    this.safety.assertValidFloor(floor);
    if (direction !== Direction.UP && direction !== Direction.DOWN) {
      throw new Error(`Invalid hall direction: ${direction}`);
    }

    const elevator = this.dispatchStrategy.determineBestElevator(
      this.building.elevators,
      floor,
      direction,
    );
    elevator.addDestination(floor, this.safety);
    return elevator;
  }

  handleCarCall(elevatorId, floor) {
    this.safety.assertValidFloor(floor);

    const elevator = this.building.elevators.find((e) => e.id === elevatorId);
    if (!elevator) {
      throw new Error(`Unknown elevator id: ${elevatorId}`);
    }

    elevator.addDestination(floor, this.safety);
    return elevator;
  }
}

module.exports = { Controller };
