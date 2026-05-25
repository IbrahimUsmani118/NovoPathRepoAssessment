class Engine {
  constructor(building, controller) {
    this.building = building;
    this.controller = controller;
    this.tickCount = 0;
  }

  get currentTick() {
    return this.tickCount;
  }

  step() {
    for (const elevator of this.building.elevators) {
      elevator.tick();
    }
    this.tickCount += 1;
  }

  run(ticks) {
    for (let i = 0; i < ticks; i += 1) {
      this.step();
    }
  }
}

module.exports = { Engine };
