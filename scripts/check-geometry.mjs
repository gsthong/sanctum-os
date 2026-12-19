import assert from 'node:assert/strict';
import { createWireframeGeometry, projectPoint, WIREFRAME_STUDIES } from '../src/lib/wireframe.ts';
import { desktopBounds, fitWindow, tileWindows } from '../src/lib/windowLayout.ts';

const { vertices, objectVertices } = createWireframeGeometry();
assert.equal(vertices.length % 12, 0, 'GL_LINES needs complete pairs of position/color vertices');
assert.ok(objectVertices > 1000 && objectVertices < vertices.length / 6);
assert.ok(vertices.every(Number.isFinite));
for (let i = 0; i < vertices.length; i += 6) {
  assert.ok(vertices.slice(i + 3, i + 6).every((color) => color >= 0 && color <= 1));
}
for (const [width, height] of [[768, 500], [1024, 768], [1440, 1000], [1920, 1080]]) {
  const area = desktopBounds(width, height);
  for (const rect of [{ x: -200, y: -300, w: 9000, h: 9000 }, { x: 4000, y: 3000, w: 500, h: 300 }]) {
    const fitted = fitWindow(rect, width, height);
    assert.ok(fitted.x >= area.x && fitted.y >= area.y);
    assert.ok(fitted.x + fitted.w <= area.x + area.w && fitted.y + fitted.h <= area.y + area.h);
  }
  for (let count = 0; count <= 9; count++) {
    const tiles = Object.values(tileWindows(Array.from({ length: count }, (_, i) => String(i)), width, height));
    assert.equal(tiles.length, count);
    for (const rect of tiles) {
      assert.ok(rect.w > 0 && rect.h > 0);
      assert.ok(rect.x >= area.x && rect.y >= area.y);
      assert.ok(rect.x + rect.w <= area.x + area.w + 0.01 && rect.y + rect.h <= area.y + area.h + 0.01);
      for (const other of tiles.filter((item) => item !== rect)) {
        assert.ok(rect.x + rect.w <= other.x + 0.01 || other.x + other.w <= rect.x + 0.01
          || rect.y + rect.h <= other.y + 0.01 || other.y + other.h <= rect.y + 0.01, 'Tiled windows overlap');
      }
    }
  }
}
console.log('Window layout checks passed: floating bounds, 0-9 non-overlapping tiled windows, four viewport sizes.');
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