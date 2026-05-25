const { Direction, ElevatorState } = require('../types');

/**
 * SCAN-style dispatch — favors cars already moving toward the hall call,
 * which reduces reversal churn in high-rise peak traffic.
 */
class ScanStrategy {
  determineBestElevator(elevators, requestFloor, hallDirection) {
    let best = elevators[0];
    let bestScore = Infinity;

    for (const elevator of elevators) {
      const score = this._score(elevator, requestFloor, hallDirection);
      if (score < bestScore) {
        bestScore = score;
        best = elevator;
      }
    }

    return best;
  }

  _score(elevator, requestFloor, hallDirection) {
    const distance = Math.abs(elevator.currentFloor - requestFloor);
    let score = distance;

    if (elevator.state === ElevatorState.IDLE) {
      return score;
    }

    if (elevator.direction === hallDirection) {
      const movingTowardCall =
        (hallDirection === Direction.UP &&
          elevator.currentFloor <= requestFloor) ||
        (hallDirection === Direction.DOWN &&
          elevator.currentFloor >= requestFloor);
      if (movingTowardCall) {
        score -= 3;
      }
    } else if (elevator.direction !== Direction.NONE) {
      score += 4;
    }

    return score;
  }
}

module.exports = { ScanStrategy };
