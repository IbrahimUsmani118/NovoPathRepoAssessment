const { Elevator } = require('../src/models/Elevator');
const { Direction, ElevatorState } = require('../src/types');

const defaultConstraints = {
  maxCapacity: 10,
  maxWeightLbs: 2500,
  doorOpenDurationTicks: 2,
  travelTimePerFloorTicks: 1,
};

function runTicks(elevator, count) {
  for (let i = 0; i < count; i += 1) {
    elevator.tick();
  }
}

describe('Elevator', () => {
  it('starts idle on the given floor', () => {
    const elevator = new Elevator(1, defaultConstraints, 3);

    expect(elevator.currentFloor).toBe(3);
    expect(elevator.direction).toBe(Direction.NONE);
    expect(elevator.state).toBe(ElevatorState.IDLE);
  });

  it('moves toward a queued destination', () => {
    const elevator = new Elevator(1, defaultConstraints, 1);
    elevator.addDestination(4);

    expect(elevator.state).toBe(ElevatorState.MOVING);
    expect(elevator.direction).toBe(Direction.UP);

    runTicks(elevator, 3);

    expect(elevator.currentFloor).toBe(4);
    expect(elevator.state).toBe(ElevatorState.DOORS_OPENING);
  });

  it('cycles doors then returns to idle when done', () => {
    const elevator = new Elevator(1, defaultConstraints, 1);
    elevator.addDestination(2);

    runTicks(elevator, 1);

    expect(elevator.currentFloor).toBe(2);
    expect(elevator.state).toBe(ElevatorState.DOORS_OPENING);

    elevator.tick();
    expect(elevator.state).toBe(ElevatorState.DOORS_OPEN);

    runTicks(elevator, defaultConstraints.doorOpenDurationTicks);
    expect(elevator.state).toBe(ElevatorState.DOORS_CLOSING);

    elevator.tick();
    expect(elevator.state).toBe(ElevatorState.IDLE);
    expect(elevator.direction).toBe(Direction.NONE);
  });

  it('does not move while doors are open', () => {
    const elevator = new Elevator(1, defaultConstraints, 1);
    elevator.addDestination(2);
    runTicks(elevator, 2);
    elevator.tick();

    const floorWhileOpen = elevator.currentFloor;
    runTicks(elevator, defaultConstraints.doorOpenDurationTicks);
    expect(elevator.currentFloor).toBe(floorWhileOpen);
  });
});
