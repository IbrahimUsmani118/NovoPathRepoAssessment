const { ScanStrategy } = require('../src/core/ScanStrategy');
const { Elevator } = require('../src/models/Elevator');
const { Direction, ElevatorState } = require('../src/types');

const elevatorConstraints = {
  maxCapacity: 10,
  maxWeightLbs: 2500,
  doorOpenDurationTicks: 2,
  travelTimePerFloorTicks: 1,
};

describe('ScanStrategy', () => {
  const strategy = new ScanStrategy();

  it('prefers an elevator already moving up toward the call', () => {
    const idleLow = new Elevator(1, elevatorConstraints, 1);
    const movingUp = new Elevator(2, elevatorConstraints, 4);
    movingUp._state = ElevatorState.MOVING;
    movingUp._direction = Direction.UP;

    const chosen = strategy.determineBestElevator(
      [idleLow, movingUp],
      8,
      Direction.UP,
    );

    expect(chosen.id).toBe(2);
  });
});
