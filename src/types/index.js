const Direction = {
  UP: 'UP',
  DOWN: 'DOWN',
  NONE: 'NONE',
};

const ElevatorState = {
  IDLE: 'IDLE',
  MOVING: 'MOVING',
  DOORS_OPENING: 'DOORS_OPENING',
  DOORS_OPEN: 'DOORS_OPEN',
  DOORS_CLOSING: 'DOORS_CLOSING',
};

module.exports = { Direction, ElevatorState };
