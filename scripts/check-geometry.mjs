import assert from 'node:assert/strict';
import { createWireframeGeometry, projectPoint } from '../src/lib/wireframe.ts';

const { vertices, objectVertices } = createWireframeGeometry();
assert.equal(vertices.length % 12, 0, 'GL_LINES needs complete pairs of position/color vertices');
assert.ok(objectVertices > 1000 && objectVertices < vertices.length / 6);
assert.ok(vertices.every(Number.isFinite));
for (let i = 0; i < vertices.length; i += 6) {
  assert.ok(vertices.slice(i + 3, i + 6).every((color) => color >= 0 && color <= 1));
}
assert.deepEqual(projectPoint([0, 0, 0], 0, 1), [0, 0, 6]);
for (const aspect of [0.5, 1, 2]) {
  for (const angle of [0, Math.PI / 2, Math.PI]) {
    assert.ok(projectPoint([1, 1, 1], angle, aspect).every(Number.isFinite));
  }
}
console.log(`Wireframe check passed: ${vertices.length / 6} vertices, valid perspective projection.`);