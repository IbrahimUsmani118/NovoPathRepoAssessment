const { Building } = require('../src/models/Building');
const { Elevator } = require('../src/models/Elevator');
const { Controller } = require('../src/core/Controller');
const { SafetyRules } = require('../src/core/SafetyRules');
const { NearestCarStrategy } = require('../src/core/NearestCarStrategy');
const { Direction } = require('../src/types');

const buildingConfig = { totalFloors: 10, numberOfElevators: 3, minFloor: 1 };
const elevatorConstraints = {
  maxCapacity: 10,
  maxWeightLbs: 2500,
  doorOpenDurationTicks: 2,
  travelTimePerFloorTicks: 1,
};

const safety = new SafetyRules(buildingConfig, elevatorConstraints);
const nearestStrategy = new NearestCarStrategy();

describe('Controller', () => {
  it('can be constructed with a building and dispatch strategy', () => {
    const building = new Building(buildingConfig, elevatorConstraints);
    const controller = new Controller(building, nearestStrategy, safety);

    expect(controller).toBeDefined();
    expect(building.elevators).toHaveLength(3);
  });

  it('dispatch strategy picks the closest elevator', () => {
    const near = new Elevator(1, elevatorConstraints, 7);
    const far = new Elevator(2, elevatorConstraints, 2);

    const chosen = nearestStrategy.determineBestElevator([far, near], 8);

    expect(chosen.id).toBe(1);
    expect(chosen.currentFloor).toBe(7);
  });

  it('assigns hall calls to the chosen elevator', () => {
    const building = new Building(buildingConfig, elevatorConstraints);
    const controller = new Controller(building, nearestStrategy, safety);

    const assigned = controller.handleHallCall(8, Direction.UP);

    expect(assigned.destinations).toContain(8);
  });

  it('routes in-car calls to a specific elevator', () => {
    const building = new Building(buildingConfig, elevatorConstraints);
    const controller = new Controller(building, nearestStrategy, safety);

    const car = controller.handleCarCall(2, 6);

    expect(car.id).toBe(2);
    expect(car.destinations).toContain(6);
  });

  it('rejects out-of-range hall calls', () => {
    const building = new Building(buildingConfig, elevatorConstraints);
    const controller = new Controller(building, nearestStrategy, safety);

    expect(() => controller.handleHallCall(99, Direction.UP)).toThrow(
      /out of range/,
    );
  });
});
