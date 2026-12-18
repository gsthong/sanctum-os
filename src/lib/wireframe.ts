export type Point3 = readonly [number, number, number];

/** Independent line segments: position.xyz + color.rgb for each vertex. */
export function createWireframeGeometry() {
  const vertices: number[] = [];
  const add = (a: Point3, b: Point3, color: Point3) => vertices.push(...a, ...color, ...b, ...color);
  const tau = Math.PI * 2;

  // A low-poly sphere and three inclined orbital rings.
  const sphere = (latitude: number, longitude: number): Point3 => [
    Math.cos(latitude) * Math.cos(longitude) * 1.06,
    Math.sin(latitude) * 1.06,
    Math.cos(latitude) * Math.sin(longitude) * 1.06,
  ];
  for (let lat = 1; lat < 12; lat++) {
    const phi = -Math.PI / 2 + lat * Math.PI / 12;
    for (let step = 0; step < 48; step++) {
      add(sphere(phi, step * tau / 48), sphere(phi, (step + 1) * tau / 48), [0.46, 0.79, 0.7]);
    }
  }
  for (let lon = 0; lon < 20; lon++) {
    for (let step = 0; step < 24; step++) {
      add(sphere(-Math.PI / 2 + step * Math.PI / 24, lon * tau / 20),
        sphere(-Math.PI / 2 + (step + 1) * Math.PI / 24, lon * tau / 20), [0.3, 0.59, 0.53]);
    }
  }
  for (let ring = 0; ring < 3; ring++) {
    const tilt = 0.22 + ring * 0.62;
    const point = (angle: number): Point3 => {
      const x = Math.cos(angle) * (1.55 + ring * 0.19);
      const z = Math.sin(angle) * (1.55 + ring * 0.19);
      return [x, z * Math.sin(tilt), z * Math.cos(tilt)];
    };
    for (let step = 0; step < 100; step++) {
      add(point(step * tau / 100), point((step + 1) * tau / 100),
        ring === 1 ? [0.84, 0.68, 0.4] : [0.33, 0.52, 0.47]);
    }
  }
  const objectVertices = vertices.length / 6;
  // Separate stationary perspective floor, not a flat screen-space grid.
  for (let i = -10; i <= 10; i++) {
    add([i * 0.65, -1.65, -7], [i * 0.65, -1.65, 7], [0.13, 0.29, 0.25]);
    add([-6.5, -1.65, i * 0.65], [6.5, -1.65, i * 0.65], [0.13, 0.29, 0.25]);
  }
  return { vertices: new Float32Array(vertices), objectVertices };
}

export function projectPoint(point: Point3, angle: number, aspect: number): [number, number, number] {
  const x = point[0] * Math.cos(angle) + point[2] * Math.sin(angle);
  const z = -point[0] * Math.sin(angle) + point[2] * Math.cos(angle);
  const y = point[1] * Math.cos(-0.2) - z * Math.sin(-0.2);
  const depth = point[1] * Math.sin(-0.2) + z * Math.cos(-0.2) + 6;
  return [x * 2.8 / (depth * aspect), y * 2.8 / depth, depth];
}