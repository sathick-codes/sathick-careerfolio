import { useId } from 'react'

// Geometry for two meshed spur gears (12 teeth : 8 teeth). Pitch radii are proportional to tooth count.
export const GEAR = { tA: 12, tB: 8, pA: 15, pB: 10, depth: 3.4 }
export const MESH_ANGLE = -30 // direction (deg) of gear B from gear A

export function gearPath(cx, cy, pitch, teeth, depth) {
  const ro = pitch + depth / 2
  const ri = pitch - depth / 2
  const step = (Math.PI * 2) / teeth
  const pts = []
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    // trapezoid tooth: root -> tip -> tip -> root
    const f = [-0.5, -0.2, 0.2, 0.5]
    const r = [ri, ro, ro, ri]
    f.forEach((k, j) => pts.push([cx + r[j] * Math.cos(a + k * step * 0.86), cy + r[j] * Math.sin(a + k * step * 0.86)]))
  }
  return 'M' + pts.map((p) => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z'
}

// Returns the rotation (deg) of gear B for a given rotation of gear A, so teeth always mesh.
export const meshB = (angleA) => 37.5 - angleA * (GEAR.tA / GEAR.tB)

const rad = (d) => (d * Math.PI) / 180
export const centers = (cx, cy) => {
  const d = GEAR.pA + GEAR.pB
  return { a: [cx, cy], b: [cx + d * Math.cos(rad(MESH_ANGLE)), cy + d * Math.sin(rad(MESH_ANGLE))] }
}

export function gearBox(size) {
  const c = centers(0, 0)
  const minX = -GEAR.pA - GEAR.depth - 2, maxX = c.b[0] + GEAR.pB + GEAR.depth + 2
  const minY = c.b[1] - GEAR.pB - GEAR.depth - 2, maxY = GEAR.pA + GEAR.depth + 2
  const k = size / (maxX - minX)
  return { w: size, h: (maxY - minY) * k, ox: -minX * k, oy: -minY * k }
}

/** Static SVG of two meshed gears. `angle` rotates gear A (B follows). */
export function GearPair({ angle = 0, size = 56, className = '', transition = '' , refA, refB }) {
  const id = useId().replace(/:/g, '')
  const c = centers(0, 0)
  const pad = 22
  const minX = -GEAR.pA - GEAR.depth - 2, maxX = c.b[0] + GEAR.pB + GEAR.depth + 2
  const minY = c.b[1] - GEAR.pB - GEAR.depth - 2, maxY = GEAR.pA + GEAR.depth + 2
  const vb = `${minX} ${minY} ${maxX - minX} ${maxY - minY}`
  const dA = gearPath(0, 0, GEAR.pA, GEAR.tA, GEAR.depth)
  const dB = gearPath(c.b[0], c.b[1], GEAR.pB, GEAR.tB, GEAR.depth)
  const st = (a, o) => ({ transform: `rotate(${a}deg)`, transformOrigin: `${o[0]}px ${o[1]}px`, transition })
  return (
    <svg className={className} width={size} height={(size * (maxY - minY)) / (maxX - minX)} viewBox={vb} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7be9ff" />
          <stop offset="1" stopColor="#3a6bff" />
        </linearGradient>
      </defs>
      <g ref={refA} style={st(angle, c.a)}>
        <path d={dA} fill="rgba(20,50,110,.55)" stroke={`url(#g${id})`} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx={0} cy={0} r={5} fill="none" stroke={`url(#g${id})`} strokeWidth="1.2" />
        <circle cx={0} cy={0} r={1.6} fill="#9eefff" />
      </g>
      <g ref={refB} style={st(meshB(angle), c.b)}>
        <path d={dB} fill="rgba(20,50,110,.55)" stroke={`url(#g${id})`} strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx={c.b[0]} cy={c.b[1]} r={3.4} fill="none" stroke={`url(#g${id})`} strokeWidth="1.2" />
        <circle cx={c.b[0]} cy={c.b[1]} r={1.2} fill="#9eefff" />
      </g>
    </svg>
  )
}
