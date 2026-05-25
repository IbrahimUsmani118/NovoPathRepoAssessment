const { parseConfigArg } = require('./core/loadConfig');
const { createSimulation } = require('./simulation/createSimulation');
const { Direction } = require('./types');

/**
 * High-rise architect walkthrough — swap config without code changes:
 *   node src/demo.js --config config.highrise.json
 */
function main() {
  const configPath = parseConfigArg();
  const { config, building, controller, engine } =
    createSimulation(configPath);

  console.log('High-rise design session');
  console.log(
    `${building.totalFloors}-floor tower, ${building.elevators.length} cars, SCAN dispatch`,
  );

  const morningPeak = [
    { floor: 1, direction: Direction.UP },
    { floor: 1, direction: Direction.UP },
    { floor: 2, direction: Direction.UP },
    { floor: 45, direction: Direction.DOWN },
    { floor: 50, direction: Direction.DOWN },
  ];

  for (const call of morningPeak) {
    controller.handleHallCall(call.floor, call.direction);
  }

  engine.run(80);
  console.log('\nAfter peak window (80 ticks):');
  building.elevators.forEach((e) => {
    console.log(
      `Car ${e.id}: floor ${e.currentFloor}, state ${e.state}, queue [${e.destinations}]`,
    );
  });
}

main();
