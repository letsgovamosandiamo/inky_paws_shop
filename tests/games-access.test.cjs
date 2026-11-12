// Run with: node tests/games-access.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['access-config.js', 'access-service.js'].map(file =>
  fs.readFileSync(path.join(__dirname, '../games', file), 'utf8')).join('\n');
const saved = new Map();
const storage = {
  getItem: key => saved.get(key) ?? null,
  setItem: (key, value) => saved.set(key, value),
  removeItem: key => saved.delete(key)
};
function boot(localStorage = storage) {
  const context = { window: {}, localStorage };
  vm.runInNewContext(source, context);
  return context.window;
}
let app = boot();
const key = app.InkyGamesAccessConfig.storageKey;
for (const pass of app.InkyGamesAccessConfig.passes) {
  assert.equal(app.InkyGamesAccess.unlock(pass.password), true);
  assert.equal(app.InkyGamesAccess.unlock(`  ${pass.password.toLowerCase()}  `), true);
  assert.equal(saved.get(key).includes(pass.password), false);
  assert.equal(boot().InkyGamesAccess.restore(), true);
  app.InkyGamesAccess.lock();
  assert.equal(saved.has(key), false);
  assert.equal(boot().InkyGamesAccess.restore(), false);
}
assert.equal(app.InkyGamesAccess.unlock('wrong'), false);
for (const value of ['bad json', 'null', '{}',
  '{"version":0,"passId":"look-3b"}', '{"version":1,"passId":"removed"}']) {
  saved.set(key, value);
  assert.equal(boot().InkyGamesAccess.restore(), false);
  assert.equal(saved.has(key), false);
}
const unavailable = () => { throw new Error('Storage unavailable'); };
app = boot({ getItem: unavailable, setItem: unavailable, removeItem: unavailable });
assert.equal(app.InkyGamesAccess.restore(), false);
assert.equal(app.InkyGamesAccess.unlock('IP26LOOK3B'), true);
assert.equal(app.InkyGamesAccess.storageAvailable, false);
console.log('All Games Hub access service checks passed.');
