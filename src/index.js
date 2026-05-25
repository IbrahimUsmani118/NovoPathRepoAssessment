const { parseConfigArg } = require('./core/loadConfig');
const { createSimulation } = require('./simulation/createSimulation');
const { Direction } = require('./types');

function formatCar(elevator) {
  return `  Car ${elevator.id}: floor ${elevator.currentFloor}, state ${elevator.state}, dir ${elevator.direction}, stops [${elevator.destinations.join(', ')}]`;
}

function main() {
  const configPath = parseConfigArg();
  const { config, building, controller, engine } =
    createSimulation(configPath);

  console.log('=== Elevator Simulator (NovoPath Assessment) ===');
  console.log(
    `Building: ${building.totalFloors} floors, ${building.elevators.length} elevators`,
  );
  console.log(`Dispatch: ${config.dispatchStrategy || 'nearest'}`);
  console.log('');

  const scenario = [
    { type: 'hall', floor: 3, direction: Direction.UP },
    { type: 'hall', floor: 8, direction: Direction.UP },
    { type: 'car', elevatorId: 2, floor: 5 },
    { type: 'hall', floor: 1, direction: Direction.DOWN },
  ];

  for (const event of scenario) {
    if (event.type === 'hall') {
      const car = controller.handleHallCall(event.floor, event.direction);
      console.log(
        `Hall call floor ${event.floor} ${event.direction} -> Car ${car.id}`,
      );
    } else {
      const car = controller.handleCarCall(event.elevatorId, event.floor);
      console.log(
        `Car ${event.elevatorId} panel -> floor ${event.floor} (Car ${car.id})`,
      );
    }
  }

  console.log('\n--- Simulation (20 ticks) ---');
  for (let t = 1; t <= 20; t += 1) {
    engine.step();
    const moving = building.elevators.some(
      (e) => e.state === 'MOVING' || e.destinations.length > 0,
    );
    if (moving && (t <= 5 || t % 5 === 0 || t === 20)) {
      console.log(`Tick ${t}:`);
      building.elevators.forEach((e) => console.log(formatCar(e)));
    }
  }

  console.log('\n--- Final state ---');
  building.elevators.forEach((e) => console.log(formatCar(e)));
}

main();
