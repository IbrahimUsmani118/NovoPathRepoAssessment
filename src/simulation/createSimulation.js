const { Building } = require('../models/Building');
const { Controller } = require('../core/Controller');
const { Engine } = require('./Engine');
const { SafetyRules } = require('../core/SafetyRules');
const { NearestCarStrategy } = require('../core/NearestCarStrategy');
const { ScanStrategy } = require('../core/ScanStrategy');
const { loadConfig } = require('../core/loadConfig');

function resolveStrategy(name) {
  const normalized = (name || 'nearest').toLowerCase();
  if (normalized === 'scan') {
    return new ScanStrategy();
  }
  return new NearestCarStrategy();
}

function createSimulation(configPath) {
  const config = loadConfig(configPath);
  const building = new Building(config.building, config.elevatorConstraints);
  const safety = new SafetyRules(config.building, config.elevatorConstraints);
  const strategy = resolveStrategy(config.dispatchStrategy);
  const controller = new Controller(building, strategy, safety);
  const engine = new Engine(building, controller);

  return { config, building, safety, controller, engine };
}

module.exports = { createSimulation, resolveStrategy };
