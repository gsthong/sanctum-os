export type Point3 = readonly [number, number, number];
export type WireframeStudy = 'orbit' | 'cube' | 'terrain';

export const WIREFRAME_STUDIES = [
  { id: 'orbit', label: 'Orbital study', caption: 'A small world, from a few lines.' },
  { id: 'cube', label: 'Mesh study', caption: 'Vertices, edges, and a little perspective.' },
  { id: 'terrain', label: 'Height field', caption: 'A landscape built from sine waves.' },
] as const;

/** Independent line segments: position.xyz + color.rgb for each vertex. */
export function createWireframeGeometry(study: WireframeStudy = 'orbit') {
  const vertices: number[] = [];
  const add = (a: Point3, b: Point3, color: Point3) => vertices.push(...a, ...color, ...b, ...color);
  const tau = Math.PI * 2;

  if (study === 'cube') {
    // Subdivide each face rather than drawing a solid box or loading a model.
    for (let axis = 0; axis < 3; axis++) {
      for (const face of [-1, 1]) {
        const point = (a: number, b: number): Point3 => {
          const p: [number, number, number] = [0, 0, 0];
          p[axis] = face;
          p[(axis + 1) % 3] = a;
          p[(axis + 2) % 3] = b;
          return p;
        };
        for (let i = 0; i <= 8; i++) {
          const value = -1 + i / 4;
          const color: Point3 = i === 0 || i === 8 ? [0.84, 0.68, 0.4] : [0.4, 0.7, 0.57];
          add(point(-1, value), point(1, value), color);
          add(point(value, -1), point(value, 1), color);
        }
      }
    }
  } else if (study === 'terrain') {
    const point = (x: number, z: number): Point3 => [x, Math.sin(x * 1.8) * Math.cos(z * 1.5) * 0.45 - 0.2, z];
    for (let x = 0; x < 24; x++) {
      for (let z = 0; z < 24; z++) {
        const a = point(x / 6 - 2, z / 6 - 2);
        const b = point((x + 1) / 6 - 2, z / 6 - 2);
        const c = point(x / 6 - 2, (z + 1) / 6 - 2);
        const color: Point3 = a[1] > 0 ? [0.78, 0.7, 0.4] : [0.32, 0.65, 0.53];
        add(a, b, color);
        add(a, c, color);
        add(b, c, [0.18, 0.39, 0.32]);
      }
    }
  } else {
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
  }
  const objectVertices = vertices.length / 6;
  // Separate stationary perspective floor, not a flat screen-space grid.
  for (let i = -10; i <= 10; i++) {
    add([i * 0.65, -1.65, -4], [i * 0.65, -1.65, 7], [0.13, 0.29, 0.25]);
    const z = (i + 10) * 0.55 - 4;
    add([-6.5, -1.65, z], [6.5, -1.65, z], [0.13, 0.29, 0.25]);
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