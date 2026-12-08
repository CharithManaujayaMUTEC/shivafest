import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshReflectorMaterial, PerformanceMonitor } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ToneMapping, Noise } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import * as THREE from 'three'
import { rng, glowTexture } from './util.js'
import { isLow } from './quality.js'

const LOW = isLow()

/* A temple sanctum at night: black granite Shivalingam with vibhuti (tripundra) and kumkum,
   brass avudaiyar, marigold & jasmine garland, a Chola-bronze ring of fire (prabhai),
   clay agal vilakku lamps, rice-flour kolam on a wet stone floor, incense haze and falling petals. */

const V = (pts) => pts.map(([x, y]) => new THREE.Vector2(x, y))

/* ---------- textures ---------- */
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t }

// lingam profile with an evenly sampled shaft so UV v maps cleanly to height
const LR = 0.62, LH = 1.25
function lingamProfile() {
  const p = [[0, 0], [LR, 0]]
  for (let i = 1; i <= 24; i++) p.push([LR, (LH * i) / 24])
  for (let i = 1; i <= 16; i++) { const a = (i / 16) * Math.PI / 2; p.push([Math.max(0.0001, LR * Math.cos(a)), LH + 0.82 * Math.sin(a)]) }
  return p
}
const vAt = (y) => (1 + 24 * (y / LH)) / (lingamProfile().length - 1)

function lingamMaps() {
  const W = 1024, H = 1024, r = rng(7)
  const bands = [0.6, 0.75, 0.9].map((f) => (1 - vAt(LH * f)) * H)
  const ash = (g, white) => {
    for (const y of bands) {
      for (let i = 0; i < 2600; i++) {
        const u = (r() - 0.5), x = W * 0.5 + u * W * 0.3, taper = 1 - Math.pow(Math.abs(u) * 2, 4)
        const yy = y + (r() - 0.5) * 26 * taper
        g.fillStyle = white ? `rgba(226, 230, 240,${0.25 + r() * 0.6})` : `rgba(255,255,255,${0.6 + r() * 0.4})`
        g.beginPath(); g.arc(x, yy, 1.5 + r() * 3, 0, 7); g.fill()
      }
    }
  }
  const map = canvas(W, H, (g) => {
    g.fillStyle = '#0b0b0d'; g.fillRect(0, 0, W, H)
    for (let i = 0; i < 9000; i++) { const v = 10 + r() * 22; g.fillStyle = `rgb(${v},${v},${v + 2})`; g.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2) }
    ash(g, true)
    const cy = bands[1], cx = W / 2
    g.fillStyle = '#7b9cea'; g.beginPath(); g.ellipse(cx, cy + 4, 20, 26, 0, 0, 7); g.fill() // chandanam
    g.fillStyle = '#2445b1'; g.beginPath(); g.arc(cx, cy + 4, 13, 0, 7); g.fill() // kumkum
  })
  map.colorSpace = THREE.SRGBColorSpace
  const rough = canvas(W, H, (g) => { g.fillStyle = 'rgb(38,38,38)'; g.fillRect(0, 0, W, H); ash(g, false); g.fillStyle = '#ddd'; g.beginPath(); g.arc(W / 2, bands[1] + 4, 24, 0, 7); g.fill() })
  return { map, rough }
}

function kolamMap() {
  const S = 2048, c = S / 2, r = rng(11)
  const t = canvas(S, S, (g) => {
    g.fillStyle = '#100d0c'; g.fillRect(0, 0, S, S)
    for (let i = 0; i < 26000; i++) { const v = 14 + r() * 16; g.fillStyle = `rgba(${v + 6},${v},${v - 2},.9)`; g.fillRect(r() * S, r() * S, 2, 2) }
    // stone slab joints
    g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 4
    for (let k = 0; k <= S; k += 256) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k, S); g.stroke(); g.beginPath(); g.moveTo(0, k); g.lineTo(S, k); g.stroke() }
    const chalk = (w, a = 0.9) => { g.strokeStyle = `rgba(228, 233, 245,${a})`; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round' }
    g.save(); g.translate(c, c)
    // colour rangoli petals (kumkum, turmeric, leaf)
    const cols = ['#2240a5', '#7b9cea', '#1f7a3a', '#7b9cea']
    for (let ring = 0; ring < 2; ring++) {
      const n = ring ? 16 : 12, R0 = ring ? 610 : 430, R1 = ring ? 820 : 600
      for (let i = 0; i < n; i++) {
        g.save(); g.rotate((i / n) * Math.PI * 2 + ring * 0.1)
        g.beginPath(); g.moveTo(0, R0); g.quadraticCurveTo(-((R1 - R0) * 0.55), (R0 + R1) / 2, 0, R1); g.quadraticCurveTo((R1 - R0) * 0.55, (R0 + R1) / 2, 0, R0)
        g.fillStyle = cols[(i + ring) % cols.length]; g.globalAlpha = 0.8; g.fill(); g.globalAlpha = 1; chalk(7); g.stroke()
        g.restore()
      }
    }
    // concentric chalk lines and pulli (dots)
    for (const [R, w] of [[400, 8], [420, 3], [620, 5], [850, 8], [870, 3]]) { chalk(w); g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke() }
    g.fillStyle = 'rgba(228, 233, 245,.95)'
    for (const [R, n] of [[930, 72], [980, 84]]) for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; g.beginPath(); g.arc(Math.cos(a) * R, Math.sin(a) * R, 7, 0, 7); g.fill() }
    // looping kambi kolam border
    chalk(5); g.beginPath()
    for (let i = 0; i <= 720; i++) { const a = (i / 720) * 6.283, R = 955 + Math.sin(a * 78) * 28; i ? g.lineTo(Math.cos(a) * R, Math.sin(a) * R) : g.moveTo(Math.cos(a) * R, Math.sin(a) * R) }
    g.stroke(); g.restore()
  })
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.9, 1.9); t.offset.set(-0.45, -0.45)
  return t
}

/* ---------- flame shader (instanced, view-aligned) ---------- */
const flameMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  uniforms: { uTime: { value: 0 }, uGain: { value: 3.2 } },
  vertexShader: /* glsl */`
    attribute vec3 iPos; attribute vec3 iData; // scale, angle, seed
    uniform float uTime; varying vec2 vUv; varying float vSeed;
    void main(){
      vUv = uv; vSeed = iData.z;
      float t = uTime * 1.0 + iData.z * 17.0;
      float flick = 1.0 + 0.10 * sin(t * 13.0) + 0.06 * sin(t * 23.0 + 1.3);
      vec2 p = position.xy * iData.x * vec2(1.0, flick);
      p.x += sin(t * 7.0 + position.y * 3.0) * 0.06 * position.y * iData.x;
      float c = cos(iData.y), s = sin(iData.y);
      p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
      vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
      mv.xy += p;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: /* glsl */`
    uniform float uTime; uniform float uGain; varying vec2 vUv; varying float vSeed;
    float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
    void main(){
      float t = uTime + vSeed * 9.0, y = vUv.y;
      float nz = n(vec2(vUv.x * 5.0, y * 7.0 - t * 4.0)) * 0.6 + n(vec2(vUv.x * 11.0, y * 15.0 - t * 7.0)) * 0.4;
      float x = (vUv.x - 0.5) * 2.0 + (nz - 0.5) * 0.55 * y;
      float w = 1.25 * sqrt(max(y, 0.0)) * pow(max(1.0 - y, 0.0), 1.15);
      float d = abs(x) / max(w, 1e-3);
      float body = (1.0 - smoothstep(0.55, 1.0, d)) * smoothstep(0.0, 0.06, y) * (1.0 - smoothstep(0.75, 1.0, y + nz * 0.25));
      float core = (1.0 - smoothstep(0.0, 0.55, d)) * (1.0 - smoothstep(0.2, 0.7, y));
      vec3 col = mix(vec3(0.85, 0.12, 0.01), vec3(1.0, 0.38, 0.04), body);
      col = mix(col, vec3(1.0, 0.72, 0.32), core * 0.85);
      col += vec3(0.05, 0.12, 0.6) * (1.0 - smoothstep(0.0, 0.14, y)) * core;
      float a = body * (0.55 + 0.45 * core);
      gl_FragColor = vec4(col * a * uGain, a);
    }`,
})

function Flames({ items, gain = 3.2 }) {
  const mat = useMemo(() => flameMat(), [])
  const geo = useMemo(() => {
    const base = new THREE.PlaneGeometry(0.5, 1, 1, 8); base.translate(0, 0.5, 0)
    const g = new THREE.InstancedBufferGeometry(); g.index = base.index
    g.setAttribute('position', base.attributes.position); g.setAttribute('uv', base.attributes.uv)
    g.setAttribute('iPos', new THREE.InstancedBufferAttribute(new Float32Array(items.flatMap((i) => i.pos)), 3))
    g.setAttribute('iData', new THREE.InstancedBufferAttribute(new Float32Array(items.flatMap((i) => [i.scale, i.angle || 0, i.seed])), 3))
    g.instanceCount = items.length; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20)
    return g
  }, [items])
  mat.uniforms.uGain.value = gain
  useFrame(({ clock }) => { mat.uniforms.uTime.value = clock.elapsedTime })
  return <mesh geometry={geo} material={mat} frustumCulled={false} renderOrder={10} />
}

/* ---------- pieces ---------- */
function Lingam() {
  const { map, rough } = useMemo(lingamMaps, [])
  const lingam = useMemo(() => new THREE.LatheGeometry(V(lingamProfile()), 96), [])
  const yoni = useMemo(() => new THREE.LatheGeometry(V([[0, 0], [1.95, 0], [1.95, 0.1], [1.82, 0.16], [1.82, 0.28], [1.6, 0.34], [1.42, 0.5], [1.42, 0.6], [1.62, 0.66], [1.86, 0.78], [1.9, 0.9], [1.86, 0.98], [1.72, 1.0], [1.6, 0.96], [0.9, 0.93], [0.6, 0.93]]), 128), [])
  const spout = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(-0.3, 0); s.bezierCurveTo(-0.26, 0.6, -0.12, 0.95, -0.09, 1.1); s.quadraticCurveTo(0, 1.22, 0.09, 1.1); s.bezierCurveTo(0.12, 0.95, 0.26, 0.6, 0.3, 0); s.lineTo(-0.3, 0)
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 24 })
    g.translate(0, 1.5, 0); g.rotateX(-Math.PI / 2); g.translate(0, 0.74, 0); return g
  }, [])
  const brass = <meshPhysicalMaterial color="#84a0e1" metalness={1} roughness={0.28} clearcoat={0.6} clearcoatRoughness={0.2} envMapIntensity={1.4} />
  return (
    <group>
      <mesh geometry={yoni} castShadow receiveShadow>{brass}</mesh>
      <mesh geometry={spout} rotation={[0, Math.PI + 0.65, 0]} castShadow>
        <meshPhysicalMaterial color="#84a0e1" metalness={1} roughness={0.28} clearcoat={0.6} clearcoatRoughness={0.2} envMapIntensity={1.4} />
      </mesh>
      <mesh geometry={lingam} position={[0, 0.93, 0]} rotation={[0, Math.PI, 0]} castShadow>
        <meshPhysicalMaterial map={map} roughnessMap={rough} roughness={1} metalness={0} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.6} />
      </mesh>
      <Garland />
    </group>
  )
}

function Garland() {
  const ref = useRef()
  const { geo, n } = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(0.1, 3), p = g.attributes.position, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.22 * Math.sin(v.x * 90) * Math.sin(v.y * 80) * Math.sin(v.z * 85); v.multiplyScalar(k); p.setXYZ(i, v.x, v.y * 0.8, v.z) }
    g.computeVertexNormals(); return { geo: g, n: 150 }
  }, [])
  const set = (m) => {
    if (!m || m.userData.done) return
    const o = new THREE.Object3D(), c = new THREE.Color(), r = rng(5)
    for (let i = 0; i < n; i++) {
      const strand = i < 60 ? 0 : 1, k = strand ? i - 60 : i, N = strand ? 90 : 60, a = (k / N) * Math.PI * 2
      // strand 0: tight ring on the base; strand 1: swag hanging from the shaft
      const R = strand ? 0.67 : 0.72, y = strand ? 1.58 - 0.34 * Math.pow(Math.abs(Math.sin(a * 1.5)), 0.7) : 1.0
      o.position.set(Math.sin(a) * R, y, Math.cos(a) * R); o.rotation.set(r() * 6, r() * 6, r() * 6)
      const jas = k % 5 === 4; o.scale.setScalar(jas ? 0.62 : 0.9 + r() * 0.25); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      m.setColorAt(i, c.set(jas ? '#e6ebf5' : (k % 2 ? '#3251b8' : '#8ca3d9')))
    }
    m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; m.userData.done = true
  }
  return <instancedMesh ref={(m) => { ref.current = m; set(m) }} args={[geo, null, n]} castShadow><meshStandardMaterial roughness={0.75} /></instancedMesh>
}

function Lamps({ count = LOW ? 7 : 9, R = 2.75 }) {
  const lamp = useMemo(() => new THREE.LatheGeometry(V([[0, 0], [0.12, 0], [0.24, 0.05], [0.3, 0.13], [0.31, 0.16], [0.27, 0.15], [0.12, 0.08], [0, 0.08]]), 40), [])
  const pos = useMemo(() => Array.from({ length: count }, (_, i) => { const a = Math.PI + ((i + 0.5) / count - 0.5) * Math.PI * 1.5; return [Math.sin(a) * -R, 0, Math.cos(a) * -R] }), [count, R])
  const flames = useMemo(() => pos.map((p, i) => ({ pos: [p[0] + 0.18, 0.13, p[2]], scale: 0.42, seed: i * 0.37 })), [pos])
  const lights = useRef([])
  useFrame(({ clock }) => { const t = clock.elapsedTime; lights.current.forEach((l, i) => { if (l) l.intensity = 2.6 + Math.sin(t * 11 + i) * 0.35 + Math.sin(t * 27 + i * 2) * 0.25 }) })
  return (
    <group>
      {pos.map((p, i) => (
        <group key={i} position={p} rotation={[0, -Math.atan2(p[0], p[2]) + Math.PI / 2, 0]}>
          <mesh geometry={lamp} castShadow receiveShadow><meshStandardMaterial color="#1c368a" roughness={0.85} /></mesh>
          <mesh position={[0.2, 0.12, 0]} rotation={[0, 0, -0.5]}><cylinderGeometry args={[0.035, 0.05, 0.16, 8]} /><meshStandardMaterial color="#1c368a" roughness={0.9} /></mesh>
        </group>
      ))}
      <Flames items={flames} gain={2.4} />
      {(LOW ? [3] : [0, 4, 8]).map((k, j) => <pointLight key={k} ref={(l) => (lights.current[j] = l)} position={[pos[k][0], 0.45, pos[k][2]]} color="#4e6fdb" distance={6} decay={2} intensity={2.6} />)}
    </group>
  )
}

function Prabhai({ R = 2.45, y = 1.95, z = -1.1 }) {
  const flames = useMemo(() => { const out = [], n = LOW ? 24 : 40; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; out.push({ pos: [Math.cos(a) * (R + 0.06), y + Math.sin(a) * (R + 0.06), z], scale: 0.62 + 0.18 * Math.sin(a), angle: a - Math.PI / 2, seed: i * 0.61 }) } return out }, [R, y, z])
  const bronze = <meshPhysicalMaterial color="#86a1df" metalness={1} roughness={0.3} clearcoat={0.4} clearcoatRoughness={0.25} />
  return (
    <group>
      {/* tiruvasi: the Chola-bronze arch of fire behind the deity */}
      <mesh position={[0, y, z]} castShadow><torusGeometry args={[R, 0.075, 24, 160, Math.PI]} />{bronze}</mesh>
      <mesh position={[0, y, z]}><torusGeometry args={[R - 0.28, 0.035, 16, 160, Math.PI]} />{bronze}</mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * R, y / 2, z]} castShadow><cylinderGeometry args={[0.08, 0.13, y, 24]} />{bronze}</mesh>
          <mesh position={[s * R, 0.08, z]}><cylinderGeometry args={[0.26, 0.3, 0.16, 24]} />{bronze}</mesh>
          <mesh position={[s * R, y, z]}><sphereGeometry args={[0.14, 24, 16]} />{bronze}</mesh>
        </group>
      ))}
      <Flames items={flames} gain={1.9} />
    </group>
  )
}

function Petals({ n = LOW ? 36 : 90 }) {
  const ref = useRef()
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, -0.07); s.quadraticCurveTo(0.06, 0, 0, 0.07); s.quadraticCurveTo(-0.06, 0, 0, -0.07); const g = new THREE.ShapeGeometry(s, 8); return g }, [])
  const st = useMemo(() => { const r = rng(9); return Array.from({ length: n }, () => ({ x: (r() - 0.5) * 9, y: r() * 7, z: (r() - 0.5) * 6 - 0.5, v: 0.25 + r() * 0.35, s: r() * 6, rx: r() * 6, ry: r() * 6, c: r() < 0.7 ? (r() < 0.5 ? '#3251b8' : '#8ca3d9') : '#2445b1' })) }, [n])
  const o = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }, dt) => {
    const m = ref.current; if (!m) return; const t = clock.elapsedTime
    st.forEach((p, i) => {
      p.y -= p.v * dt; if (p.y < 0.02) { p.y = 7; p.x = (Math.random() - 0.5) * 9 }
      o.position.set(p.x + Math.sin(t * 0.7 + p.s) * 0.4, p.y, p.z + Math.cos(t * 0.5 + p.s) * 0.3)
      o.rotation.set(p.rx + t * 1.3, p.ry + t * 0.9, t * 0.4 + p.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      if (!m.userData.c) m.setColorAt(i, new THREE.Color(p.c))
    })
    m.userData.c = true; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[geo, null, n]} castShadow><meshStandardMaterial side={THREE.DoubleSide} roughness={0.6} /></instancedMesh>
}

function Haze() {
  const pts = useRef()
  const tex = useMemo(() => glowTexture(), [])
  const { geo, seeds } = useMemo(() => {
    const r = rng(21), n = LOW ? 24 : 70, p = new Float32Array(n * 3), seeds = []
    for (let i = 0; i < n; i++) { seeds.push([(r() - 0.5) * 7, r() * 5, -1.5 + (r() - 0.5) * 3, r()]) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return { geo: g, seeds }
  }, [])
  const embers = useMemo(() => {
    const r = rng(4), n = LOW ? 60 : 160, p = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { p[i * 3] = (r() - 0.5) * 7; p[i * 3 + 1] = r() * 6; p[i * 3 + 2] = -1.2 + (r() - 0.5) * 2 }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return g
  }, [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, a = geo.attributes.position
    seeds.forEach(([x, y, z, s], i) => { const yy = (y + t * (0.12 + s * 0.1)) % 5; a.setXYZ(i, x + Math.sin(t * 0.3 + s * 6) * 0.6, yy, z) })
    a.needsUpdate = true
    const e = embers.attributes.position
    for (let i = 0; i < e.count; i++) { let y = e.getY(i) + dt * (0.3 + (i % 7) * 0.06); if (y > 6) y = 0.3; e.setY(i, y); e.setX(i, e.getX(i) + Math.sin(t * 2 + i) * 0.002) }
    e.needsUpdate = true
    if (pts.current) pts.current.material.opacity = 0.05 + Math.sin(t * 0.4) * 0.01
  })
  return (
    <>
      <points ref={pts} geometry={geo}><pointsMaterial map={tex} size={3.2} color="#9a8576" transparent opacity={0.05} depthWrite={false} sizeAttenuation /></points>
      <points geometry={embers}><pointsMaterial map={tex} size={0.07} color={[6, 2.4, 0.6]} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></points>
    </>
  )
}

function Floor({ lite }) {
  const map = useMemo(kolamMap, [])
  if (lite) return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[11, 64]} />
      <meshStandardMaterial map={map} roughness={0.55} metalness={0.2} envMapIntensity={0.6} />
    </mesh>
  )
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[11, 96]} />
      <MeshReflectorMaterial map={map} resolution={512} blur={[300, 90]} mixBlur={1.4} mixStrength={3.2} mixContrast={1.1} roughness={0.85} metalness={0.15} depthScale={1} minDepthThreshold={0.4} maxDepthThreshold={1.4} mirror={0.6} />
    </mesh>
  )
}

function Rig() {
  const { camera } = useThree()
  const look = useMemo(() => new THREE.Vector3(0, 1.75, 0), [])
  useFrame(({ pointer, clock }) => {
    const t = clock.elapsedTime
    const tx = Math.sin(t * 0.12) * 1.4 + pointer.x * 1.8, ty = 2.9 + pointer.y * 0.7
    camera.position.x += (tx - camera.position.x) * 0.03; camera.position.y += (ty - camera.position.y) * 0.03
    camera.position.z = 11.4; camera.lookAt(look)
  })
  return null
}

export default function Cosmos({ active = true }) {
  const key = useRef()
  // drops to the light path by itself if this machine can't hold the frame rate
  const [lite, setLite] = useState(LOW)
  return (
    <Canvas frameloop={active ? 'always' : 'never'} shadows={!LOW} dpr={lite ? 1 : [1, 1.5]} camera={{ position: [0, 2.9, 11.4], fov: 34 }} gl={{ antialias: false, powerPreference: 'high-performance' }}>
      <PerformanceMonitor flipflops={1} onDecline={() => setLite(true)} onFallback={() => setLite(true)} />
      <color attach="background" args={['#03050b']} />
      <fog attach="fog" args={['#03050b', 11, 22]} />
      <ambientLight intensity={0.06} />
      <spotLight ref={key} position={[2.5, 7.5, 4]} angle={0.42} penumbra={0.9} intensity={70} color="#a8bef1" castShadow={!lite} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0002} />
      <pointLight position={[0, 2.4, -1]} color="#4164d8" intensity={9} distance={7} />
      <Environment resolution={LOW ? 64 : 256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#889ee7" position={[0, 6, 3]} scale={[8, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.4} color="#4164d8" position={[-5, 1.5, -2]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.2} color="#3a3cff" position={[5, 2, 1]} scale={[2, 5, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2} color="#9ab4ef" position={[0, 2, -6]} scale={3} />
      </Environment>
      <Rig />
      <group position={[0, 0.02, 0]}>
        <Lingam />
        <Prabhai />
        <Lamps />
      </group>
      <Petals />
      <Haze />
      <Floor lite={lite} />
      <EffectComposer multisampling={0} resolutionScale={lite ? 0.75 : 1}>
        <Bloom mipmapBlur intensity={LOW ? 1.4 : 1.7} luminanceThreshold={1} luminanceSmoothing={0.2} radius={0.75} levels={lite ? 5 : 7} />
        {!lite && <Noise opacity={0.035} />}
        <Vignette offset={0.25} darkness={0.85} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </Canvas>
  )
}
