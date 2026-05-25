const { readFileSync, existsSync } = require('fs');
const { join } = require('path');

const ROOT = join(__dirname, '..', '..');

function loadConfig(configPath) {
  const resolved =
    configPath || process.env.CONFIG || join(ROOT, 'config.json');

  if (!existsSync(resolved)) {
    throw new Error(`Config file not found: ${resolved}`);
  }

  const raw = readFileSync(resolved, 'utf-8');
  return JSON.parse(raw);
}

function parseConfigArg(argv = process.argv.slice(2)) {
  const flagIndex = argv.indexOf('--config');
  if (flagIndex !== -1 && argv[flagIndex + 1]) {
    return argv[flagIndex + 1];
  }
  return undefined;
}

module.exports = { loadConfig, parseConfigArg, ROOT };
