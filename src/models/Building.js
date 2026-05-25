const { Elevator } = require('./Elevator');

class Building {
  constructor(buildingConfig, elevatorConstraints) {
    this.totalFloors = buildingConfig.totalFloors;
    this.minFloor = buildingConfig.minFloor ?? 1;
    this.elevators = Array.from(
      { length: buildingConfig.numberOfElevators },
      (_, index) =>
        new Elevator(
          index + 1,
          elevatorConstraints,
          buildingConfig.startFloor ?? 1,
        ),
    );
  }
}

module.exports = { Building };
