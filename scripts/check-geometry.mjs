import assert from 'node:assert/strict';
import { createWireframeGeometry, projectPoint, WIREFRAME_STUDIES } from '../src/lib/wireframe.ts';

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
for (const study of WIREFRAME_STUDIES) {
  const geometry = createWireframeGeometry(study.id);
  assert.equal(geometry.vertices.length % 12, 0);
  assert.ok(geometry.vertices.every(Number.isFinite));
  assert.ok(geometry.objectVertices > 0 && geometry.objectVertices % 2 === 0);
  assert.ok(geometry.objectVertices < geometry.vertices.length / 6);
  for (let i = geometry.objectVertices * 6; i < geometry.vertices.length; i += 6) {
    assert.ok(projectPoint([geometry.vertices[i], geometry.vertices[i + 1], geometry.vertices[i + 2]], 0, 1)[2] > 0.1,
      'Floor vertices must stay in front of the near plane in both renderers');
  }
  console.log(`${study.label}: ${geometry.vertices.length / 6} vertices.`);
}