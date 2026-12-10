import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const source = readFileSync(new URL('../js/main.js', import.meta.url), 'utf8');
const loading = source.slice(source.indexOf('function loadTextureOnce('), source.indexOf('const textureUpgradeQueue'));

function setup(responses) {
  const calls = [], disposed = [];
  const context = vm.createContext({
    setTimeout, clearTimeout,
    enhanceTexture: value => value, enhanceNormalTexture: value => value,
    textureLoader: { load(url, ok, progress, fail) {
      calls.push(url);
      const response = responses[url];
      setTimeout(() => response?.success
        ? ok({ url, dispose() { disposed.push(url); } }) : fail(), response?.delay ?? 1);
    } },
  });
  vm.runInContext(loading, context);
  return { run: context.loadTextureChain, calls, disposed };
}

test('a bundled texture taking longer than the old 3.5s limit still replaces the placeholder', async () => {
  const loader = setup({ 'textures/earth.jpg': { success: true, delay: 3700 } });
  const result = await loader.run(['https://mirror/earth.jpg', 'textures/earth.jpg'], { timeoutMs: 3500 });
  assert.equal(result.url, 'textures/earth.jpg');
  assert.deepEqual(loader.calls, ['textures/earth.jpg']);
});

test('missing bundled texture falls back to a mirror and releases losing textures', async () => {
  const loader = setup({
    'https://one/earth.jpg': { success: true, delay: 5 },
    'https://two/earth.jpg': { success: true, delay: 20 },
  });
  const result = await loader.run(['textures/missing.jpg', 'https://one/earth.jpg', 'https://two/earth.jpg']);
  assert.equal(result.url, 'https://one/earth.jpg');
  await new Promise(resolve => setTimeout(resolve, 30));
  assert.deepEqual(loader.disposed, ['https://two/earth.jpg']);
});
