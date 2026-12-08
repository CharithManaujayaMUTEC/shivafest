import { useMemo, useRef, useEffect } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { rng } from './util.js'
import { isLow } from './quality.js'

/* Finer, rounder versions of the map buildings: tapered tiers, mouldings,
   arched doors, kalasam finials, curved awnings and drooping palm fronds. */

const LOW = isLow()
const SEG = LOW ? 2 : 4

// a kalasam (temple finial) as a lathe, shared by gate, sanctum and lounge
export function useKalasam() {
  return useMemo(() => {
    const pts = [[0, 0], [0.22, 0], [0.26, 0.08], [0.16, 0.16], [0.3, 0.34], [0.26, 0.5], [0.12, 0.58], [0.16, 0.66], [0.06, 0.8], [0.03, 1.0], [0, 1.05]]
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 18)
  }, [])
}

// rectangular frustum: a 4-sided cylinder turned 45° and squashed in depth
function frustum(wBottom, wTop, h, depthRatio) {
  const g = new THREE.CylinderGeometry(wTop / Math.SQRT2, wBottom / Math.SQRT2, h, 4, 1)
  g.rotateY(Math.PI / 4); g.scale(1, 1, depthRatio); g.computeVertexNormals()
  return g
}

// arched doorway / niche outline
function archShape(w, h) {
  const s = new THREE.Shape(), r = w / 2
  s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(-r, 0)
  return new THREE.ShapeGeometry(s, 16)
}

/* ───────────── Gopuram entrance ───────────── */
export function Gate() {
  const kalasam = useKalasam()
  const tiers = [[6.4, 1.6], [5.6, 1.5], [4.8, 1.4], [4.0, 1.3], [3.2, 1.2], [2.4, 1.1]]
  const cols = ['#33478c', '#3c54a3', '#4862b8', '#5873cb', '#6d88dc', '#86a1e8']
  const built = useMemo(() => {
    let y = 1.8
    return tiers.map(([w, h], i) => {
      const cy = y + h / 2; y += h + 0.14
      return { w, h, cy, top: y, geo: frustum(w, w * 0.9, h, 0.5), col: cols[i] }
    })
  }, [])
  const crown = built[built.length - 1].top
  const figs = useRef(), niches = useMemo(() => archShape(0.32, 0.62), []), door = useMemo(() => archShape(1.9, 2.3), [])
  const figPos = useMemo(() => {
    const out = []
    built.forEach(({ w, h, cy }) => {
      const n = Math.max(3, Math.round(w / 0.62))
      for (let k = 0; k < n; k++) for (const side of [1, -1]) out.push([(k - (n - 1) / 2) * (w * 0.86 / n), cy - h * 0.18, side * (w * 0.25 + 0.03)])
    })
    return out
  }, [built])
  useEffect(() => {
    const d = new THREE.Object3D()
    figPos.forEach(([x, y, z], i) => { d.position.set(x, y, z); d.scale.setScalar(1); d.updateMatrix(); figs.current.setMatrixAt(i, d.matrix) })
    figs.current.instanceMatrix.needsUpdate = true
  }, [figPos])
  const stone = <meshStandardMaterial color="#2d3f7c" roughness={0.85} />
  return (
    <group position={[-26, 0, 15]} rotation={[0, -0.5, 0]}>
      {/* plinth and base with mouldings */}
      <RoundedBox args={[7.8, 0.3, 4.6]} radius={0.08} smoothness={SEG} position={[0, 0.15, 0]}>{stone}</RoundedBox>
      <RoundedBox args={[7.2, 1.5, 4]} radius={0.12} smoothness={SEG} position={[0, 1.05, 0]}><meshStandardMaterial color="#34488b" roughness={0.9} /></RoundedBox>
      <RoundedBox args={[7.6, 0.16, 4.4]} radius={0.06} smoothness={SEG} position={[0, 1.82, 0]}>{stone}</RoundedBox>
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh geometry={door} position={[0, 0.3, s * 2.01]} rotation={[0, s > 0 ? 0 : Math.PI, 0]}><meshBasicMaterial color="#05070f" /></mesh>
          {[-2.6, -1.6, 1.6, 2.6].map((x) => (<mesh key={x} position={[x, 1.05, s * 2.03]}><cylinderGeometry args={[0.12, 0.14, 1.4, 12]} /><meshStandardMaterial color="#5470c4" roughness={0.6} /></mesh>))}
        </group>
      ))}
      {/* tapered storeys, each with a cornice and glowing niches */}
      {built.map(({ w, h, cy, geo, col }, i) => (
        <group key={i}>
          <mesh geometry={geo} position={[0, cy, 0]}><meshStandardMaterial color={col} roughness={0.8} /></mesh>
          <RoundedBox args={[w * 0.92 + 0.3, 0.14, w * 0.46 + 0.3]} radius={0.05} smoothness={SEG} position={[0, cy + h / 2 + 0.07, 0]}><meshStandardMaterial color="#8aa4e8" roughness={0.5} metalness={0.3} /></RoundedBox>
          {[1, -1].map((s) => (
            <mesh key={s} geometry={niches} position={[0, cy - h * 0.3, s * (w * 0.25 + 0.06)]} rotation={[0, s > 0 ? 0 : Math.PI, 0]}><meshBasicMaterial color="#9ab4ef" toneMapped={false} /></mesh>
          ))}
        </group>
      ))}
      {/* carved figures along each storey */}
      <instancedMesh ref={figs} args={[undefined, undefined, figPos.length]}>
        <capsuleGeometry args={[0.07, 0.22, 2, 8]} /><meshStandardMaterial color="#a9bff2" roughness={0.6} />
      </instancedMesh>
      {/* barrel-vault crown with finials */}
      <mesh position={[0, crown + 0.05, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.6, 0.6, 2.6, 24, 1, false, 0, Math.PI]} /><meshStandardMaterial color="#7f9ee6" metalness={0.7} roughness={0.35} side={THREE.DoubleSide} /></mesh>
      {[-1.3, 1.3].map((x) => (<mesh key={x} position={[x, crown + 0.05, 0]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.6, 24, 0, Math.PI]} /><meshStandardMaterial color="#6d88dc" side={THREE.DoubleSide} /></mesh>))}
      {[-1, -0.5, 0, 0.5, 1].map((x) => (<mesh key={x} geometry={kalasam} position={[x, crown + 0.6, 0]} scale={0.7}><meshStandardMaterial color="#c8d6ff" emissive="#7b9cea" emissiveIntensity={0.6} metalness={0.8} roughness={0.25} /></mesh>))}
      <pointLight position={[0, 3, 4]} color="#7b9cea" intensity={60} distance={20} />
    </group>
  )
}

/* ───────────── Food court: rounded stalls with curved striped awnings ───────────── */
function stripeTexture(a, b) {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 8
  const g = cv.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(i * 8, 0, 8, 8) }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t
}
export function Food() {
  const bulbs = useMemo(() => Array.from({ length: 30 }, (_, i) => { const t = i / 29; return [-5 + t * 24, 4.9 - Math.sin(t * Math.PI) * 0.6 + Math.sin(t * Math.PI * 6) * -0.2, 0] }), [])
  const tex = useMemo(() => [['#3b5bdb', '#dfe6ff'], ['#1f2f6b', '#a9c1ff'], ['#3b5bdb', '#a9c1ff'], ['#24398a', '#dfe6ff'], ['#1f2f6b', '#dfe6ff']].map(([a, b]) => stripeTexture(a, b)), [])
  return (
    <group position={[4, 0, -14]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[i * 4 - 2, 0, i % 2 ? 2.5 : 0]}>
          <RoundedBox args={[3, 1.1, 2.2]} radius={0.12} smoothness={SEG} position={[0, 0.55, 0]}><meshStandardMaterial color="#24293b" roughness={0.9} /></RoundedBox>
          <RoundedBox args={[3.2, 0.1, 0.6]} radius={0.04} smoothness={SEG} position={[0, 1.15, 0.9]}><meshStandardMaterial color="#5a6a96" roughness={0.5} /></RoundedBox>
          {[[-1.4, -1], [1.4, -1], [-1.4, 1], [1.4, 1]].map(([x, z], k) => (<mesh key={k} position={[x, 1.6, z]}><cylinderGeometry args={[0.05, 0.05, 2.2, 8]} /><meshStandardMaterial color="#8aa4e8" metalness={0.7} roughness={0.35} /></mesh>))}
          <mesh position={[0, 2.7, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[1.25, 1.25, 3.2, 24, 1, true, 0, Math.PI]} /><meshStandardMaterial map={tex[i]} roughness={0.7} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 1.75, 1.12]}><planeGeometry args={[2.2, 0.5]} /><meshBasicMaterial color="#9ab4ef" toneMapped={false} /></mesh>
          {[-0.8, 0, 0.8].map((x) => (<mesh key={x} position={[x, 1.32, 0.85]}><sphereGeometry args={[0.16, 14, 10]} /><meshStandardMaterial color={['#dfe6ff', '#7b9cea', '#a9c1ff'][(i + Math.round(x)) % 3 < 0 ? 0 : (i + Math.round(x + 1)) % 3]} roughness={0.4} /></mesh>))}
        </group>))}
      <group position={[0, 0, -3]}>{bulbs.map((b, i) => (<mesh key={i} position={b}><sphereGeometry args={[0.1, 10, 8]} /><meshBasicMaterial color="#8da9ec" toneMapped={false} /></mesh>))}</group>
      <pointLight position={[8, 4, 0]} color="#7b9cea" intensity={50} distance={22} />
    </group>
  )
}

/* ───────────── Patron lounge: rounded pavilion with a domed roof ───────────── */
export function Vip() {
  const kalasam = useKalasam()
  return (
    <group position={[-16, 0, -11]}>
      <RoundedBox args={[7.4, 0.4, 5.4]} radius={0.12} smoothness={SEG} position={[0, 0.2, 0]}><meshStandardMaterial color="#1a1f36" roughness={0.6} /></RoundedBox>
      <RoundedBox args={[7, 1.4, 5]} radius={0.3} smoothness={SEG} position={[0, 1.1, 0]}><meshStandardMaterial color="#201b2c" roughness={0.5} metalness={0.4} /></RoundedBox>
      {[[-3.4, -2.4], [3.4, -2.4], [-3.4, 2.4], [3.4, 2.4], [0, -2.4], [0, 2.4]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 2.85, 0]}><cylinderGeometry args={[0.1, 0.12, 2.1, 12]} /><meshStandardMaterial color="#7f9ee6" metalness={0.9} roughness={0.3} /></mesh>
          <mesh position={[0, 1.86, 0]}><torusGeometry args={[0.16, 0.05, 8, 16]} /><meshStandardMaterial color="#9ab4ef" metalness={0.9} roughness={0.3} /></mesh>
        </group>))}
      <RoundedBox args={[7.6, 0.24, 5.6]} radius={0.1} smoothness={SEG} position={[0, 3.98, 0]}><meshStandardMaterial color="#7f9ee6" metalness={0.9} roughness={0.3} /></RoundedBox>
      <mesh position={[0, 4.1, 0]} scale={[1.6, 0.7, 1.15]}><sphereGeometry args={[2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2a3f8f" metalness={0.5} roughness={0.35} /></mesh>
      <mesh geometry={kalasam} position={[0, 5.45, 0]} scale={0.9}><meshStandardMaterial color="#c8d6ff" emissive="#7b9cea" emissiveIntensity={0.5} metalness={0.8} roughness={0.25} /></mesh>
      <RoundedBox args={[6.4, 1.8, 4.4]} radius={0.25} smoothness={SEG} position={[0, 2.8, 0]}><meshStandardMaterial color="#88b6ff" transparent opacity={0.12} roughness={0.1} metalness={0.8} depthWrite={false} /></RoundedBox>
      <pointLight position={[0, 3, 0]} color="#9ab4ef" intensity={30} distance={14} />
    </group>
  )
}

/* ───────────── Palms: tapered, slightly curved trunks and drooping fronds ───────────── */
export function Palms() {
  const palms = useMemo(() => {
    const r = rng(42), out = []
    for (let i = 0; i < 40; i++) {
      const edge = r()
      let x, z
      if (edge < 0.45) { x = 14 + r() * 6; z = -34 + r() * 68 } else if (edge < 0.75) { x = -46 + r() * 56; z = -30 - r() * 6 } else { x = -46 + r() * 56; z = 30 + r() * 6 }
      if (Math.abs(z) < 6 && x > 10) continue
      out.push({ x, z, h: 5 + r() * 3, lean: (r() - 0.5) * 0.35, rot: r() * 6.28 })
    }
    return out
  }, [])
  const trunk = useMemo(() => {
    // gently curved, ringed trunk built along a curve
    const path = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.1, 0.35, 0), new THREE.Vector3(0.3, 0.7, 0), new THREE.Vector3(0.6, 1, 0)])
    const g = new THREE.TubeGeometry(path, LOW ? 8 : 16, 0.2, LOW ? 6 : 10, false)
    const p = g.attributes.position, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const t = v.y; const ring = 1 + 0.08 * Math.sin(t * 60); const k = (1.3 - t * 0.5) * ring; const c = path.getPoint(Math.min(1, Math.max(0, t))); p.setXYZ(i, c.x + (v.x - c.x) * k, v.y, c.z + (v.z - c.z) * k) }
    g.computeVertexNormals(); return g
  }, [])
  const leaf = useMemo(() => {
    // a frond: long narrow blade that arcs down toward its tip
    const L = 3.4, g = new THREE.PlaneGeometry(L, 0.7, LOW ? 8 : 16, 2)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + L / 2, y = p.getY(i), t = x / L
      const w = Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t * 0.6)
      p.setXYZ(i, x, -t * t * 1.5 + Math.abs(y) * 0.25, y * w)
    }
    g.computeVertexNormals(); return g
  }, [])
  const mTrunk = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7d88a8', roughness: 1 }), [])
  const mLeaf = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1c4a33', roughness: 0.85, side: THREE.DoubleSide }), [])
  const n = LOW ? 7 : 10
  return (
    <group>
      {palms.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]} rotation={[0, p.rot, p.lean]}>
          <mesh geometry={trunk} material={mTrunk} scale={[1, p.h, 1]} />
          <group position={[0.6, p.h, 0]}>
            <mesh position={[0, -0.1, 0]}><sphereGeometry args={[0.22, 10, 8]} /><meshStandardMaterial color="#3a2f22" roughness={1} /></mesh>
            {Array.from({ length: n }).map((_, k) => (
              <mesh key={k} geometry={leaf} material={mLeaf} rotation={[0, (k / n) * Math.PI * 2, 0.25 + (k % 2) * 0.2]} />
            ))}
          </group>
        </group>
      ))}
    </group>
  )
}
