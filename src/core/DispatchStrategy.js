/**
 * @typedef {import('../models/Elevator').Elevator} Elevator
 */

/**
 * @typedef {Object} IDispatchStrategy
 * @property {(elevators: Elevator[], requestFloor: number, direction: string) => Elevator} determineBestElevator
 */

module.exports = {};
