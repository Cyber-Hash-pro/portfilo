import { BoxGeometry, CylinderGeometry, type BufferGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

type Vec3 = [number, number, number]
type Box = { size: Vec3; at: Vec3; radius?: number }

function merge(parts: BufferGeometry[]): BufferGeometry {
  const flat = parts.map((part) => (part.index ? part.toNonIndexed() : part))
  const merged = mergeGeometries(flat)
  for (const part of new Set([...parts, ...flat])) part.dispose()
  return merged
}

const boxes = (list: Box[]) =>
  merge(
    list.map(({ size, at, radius = 0.025 }) =>
      new RoundedBoxGeometry(...size, 2, Math.min(radius, ...size.map((side) => side / 2.01))).translate(...at),
    ),
  )

const discs = (list: { radius: number; height: number; at: Vec3 }[]) =>
  merge(list.map(({ radius, height, at }) => new CylinderGeometry(radius, radius, height, 40).translate(...at)))

export const PLATE = 3.1

/** Flat channels that run from the core to the modules on a plate. */
export type Trace = { from: [number, number]; to: [number, number] }

const traceBoxes = (traces: Trace[], y: number) =>
  merge(
    traces.map(({ from, to }) => {
      const width = Math.abs(to[0] - from[0]) + 0.028
      const depth = Math.abs(to[1] - from[1]) + 0.028
      return new BoxGeometry(width, 0.014, depth).translate((from[0] + to[0]) / 2, y, (from[1] + to[1]) / 2)
    }),
  )

export const traces = {
  interface: [
    { from: [0.25, 0], to: [1.05, 0] },
    { from: [0, 0.25], to: [0, 1.0] },
  ],
  services: [
    { from: [0.25, 0.1], to: [0.72, 0.1] },
    { from: [-0.25, -0.1], to: [-0.72, -0.1] },
    { from: [0.1, -0.25], to: [0.1, -0.72] },
    { from: [-0.1, 0.25], to: [-0.1, 0.72] },
    { from: [-0.1, 0.72], to: [-0.72, 0.72] },
  ],
  data: [
    { from: [0.25, 0], to: [0.62, 0] },
    { from: [-0.25, 0], to: [-0.62, 0] },
    { from: [0, 0.25], to: [0, 1.25] },
    { from: [0, 1.25], to: [1.25, 1.25] },
  ],
  infrastructure: [
    { from: [0.25, 0], to: [1.4, 0] },
    { from: [0, 0.25], to: [0, 1.4] },
    { from: [-1.4, 1.4], to: [1.4, 1.4] },
    { from: [1.4, -1.4], to: [1.4, 1.4] },
  ],
} satisfies Record<string, Trace[]>

export function createGeometry() {
  const plate = (height: number, radius: number) => new RoundedBoxGeometry(PLATE, height, PLATE, 4, radius)
  return {
    glassPlate: plate(0.085, 0.04),
    thinPlate: plate(0.1, 0.045),
    basePlate: plate(0.34, 0.07),

    // Interface: panels resting on glass.
    panels: boxes([
      { size: [0.95, 0.035, 0.62], at: [-0.82, 0.07, -0.88] },
      { size: [0.95, 0.035, 0.3], at: [-0.82, 0.07, -0.3] },
      { size: [0.44, 0.035, 1.1], at: [1.1, 0.07, 0.78] },
      { size: [0.62, 0.035, 0.44], at: [-0.98, 0.07, 0.98] },
    ]),
    // Services: separate blocks of different sizes.
    modules: boxes([
      { size: [0.62, 0.24, 0.62], at: [1.02, 0.17, 0.1] },
      { size: [0.5, 0.15, 0.5], at: [1.04, 0.125, -0.82] },
      { size: [0.62, 0.2, 0.46], at: [0.1, 0.15, -1.02] },
      { size: [0.62, 0.28, 0.62], at: [-1.02, 0.19, -0.1] },
      { size: [0.42, 0.13, 0.42], at: [-0.94, 0.115, -0.98] },
      { size: [0.56, 0.18, 0.56], at: [-1.0, 0.14, 0.94] },
      { size: [0.9, 0.12, 0.42], at: [0.78, 0.11, 1.0] },
    ]),
    // Data: stacked discs.
    stores: discs(
      [
        [0.98, -0.02, 0.36, 4],
        [-0.98, 0, 0.36, 3],
        [0.0, -1.02, 0.27, 2],
        [-0.86, 1.04, 0.24, 2],
      ].flatMap(([x, z, radius, count]) =>
        Array.from({ length: count }, (_, i) => ({ radius, height: 0.055, at: [x, 0.085 + i * 0.077, z] as Vec3 })),
      ),
    ),
    // Infrastructure: cooling fins along two faces.
    fins: boxes([
      ...Array.from({ length: 15 }, (_, i): Box => ({ size: [0.055, 0.2, 0.05], at: [-1.4 + i * 0.2, 0, PLATE / 2 + 0.012] })),
      ...Array.from({ length: 15 }, (_, i): Box => ({ size: [0.05, 0.2, 0.055], at: [PLATE / 2 + 0.012, 0, -1.4 + i * 0.2] })),
      { size: [0.9, 0.07, 0.9], at: [-0.85, 0.2, -0.85] },
      { size: [0.7, 0.05, 0.7], at: [0.75, 0.19, -0.85] },
    ]),
    interfaceTraces: traceBoxes(traces.interface, 0.05),
    servicesTraces: traceBoxes(traces.services, 0.057),
    dataTraces: traceBoxes(traces.data, 0.057),
    infrastructureTraces: traceBoxes(traces.infrastructure, 0.177),

    core: new RoundedBoxGeometry(0.3, 0.44, 0.3, 3, 0.05),
    collar: new RoundedBoxGeometry(0.48, 0.075, 0.48, 3, 0.035),
    rod: new CylinderGeometry(0.024, 0.024, 1, 16),
    cap: new CylinderGeometry(0.062, 0.062, 0.07, 20),
    pulse: new RoundedBoxGeometry(0.075, 0.03, 0.075, 2, 0.014),
  }
}

export type SculptureGeometry = ReturnType<typeof createGeometry>
