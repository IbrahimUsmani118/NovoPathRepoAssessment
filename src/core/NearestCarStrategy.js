/**
 * Nearest-car dispatch — good baseline for low-rise or light traffic.
 */
class NearestCarStrategy {
  determineBestElevator(elevators, requestFloor) {
    return elevators.reduce((best, current) => {
      const bestDistance = Math.abs(best.currentFloor - requestFloor);
      const currentDistance = Math.abs(current.currentFloor - requestFloor);
      return currentDistance < bestDistance ? current : best;
    });
  }
}

module.exports = { NearestCarStrategy };
