const { SafetyRules } = require('../src/core/SafetyRules');
const { Elevator } = require('../src/models/Elevator');
const { ElevatorState } = require('../src/types');

const buildingConfig = { totalFloors: 10, minFloor: 1 };
const elevatorConstraints = {
  maxCapacity: 2,
  maxWeightLbs: 500,
  doorOpenDurationTicks: 1,
  travelTimePerFloorTicks: 1,
};

describe('SafetyRules', () => {
  const safety = new SafetyRules(buildingConfig, elevatorConstraints);

  it('accepts floors inside the building range', () => {
    expect(() => safety.assertValidFloor(1)).not.toThrow();
    expect(() => safety.assertValidFloor(10)).not.toThrow();
  });

  it('rejects floors outside the building range', () => {
    expect(() => safety.assertValidFloor(0)).toThrow(/out of range/);
    expect(() => safety.assertValidFloor(11)).toThrow(/out of range/);
  });

  it('blocks movement while doors are not fully closed', () => {
    const elevator = new Elevator(1, elevatorConstraints, 1);
    elevator._state = ElevatorState.DOORS_OPEN;

    expect(safety.canMove(elevator)).toBe(false);
  });

  it('enforces passenger capacity', () => {
    const elevator = new Elevator(1, elevatorConstraints, 1);
    elevator.passengerCount = 2;

    expect(safety.canBoard(elevator)).toBe(false);
    expect(safety.canBoard(elevator, 1)).toBe(false);
  });
});
