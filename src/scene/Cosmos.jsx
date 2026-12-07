import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { rng, glowTexture } from './util.js'

// Nataraja-style "ring of fire" (prabhamandala) around a glowing Shivalingam, with orbiting embers.
function Fire() {
  const grp = useRef(), embers = useRef(), halo = useRef(), core = useRef()
  const glow = useMemo(() => glowTexture(), [])
  const lathe = useMemo(() => new THREE.LatheGeometry([[0, 0], [1.3, 0], [1.38, 0.14], [0.78, 0.36], [0.72, 0.7], [0.72, 2.3], [0.62, 2.6], [0.38, 2.85], [0, 2.92]].map(([x, y]) => new THREE.Vector2(x, y)), 48), [])
  const ember = useMemo(() => {
    const r = rng(3), n = 1400, p = new Float32Array(n * 3), c = new Float32Array(n * 3)
    const col = new THREE.Color()
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, R = 4.2 + (r() - 0.5) * 1.1 + (r() < 0.25 ? r() * 1.8 : 0)
      p[i * 3] = Math.cos(a) * R; p[i * 3 + 1] = Math.sin(a) * R; p[i * 3 + 2] = (r() - 0.5) * 0.8 * (R - 3.6)
      col.setHSL(0.05 + r() * 0.07, 1, 0.5 + r() * 0.25); c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g
  }, [])
  useFrame(({ clock, pointer }, dt) => {
    const t = clock.elapsedTime
    embers.current.rotation.z += dt * 0.3; embers.current.rotation.y = Math.sin(t * 0.3) * 0.25
    grp.current.rotation.y += (pointer.x * 0.5 - grp.current.rotation.y) * 0.04
    grp.current.rotation.x += (-pointer.y * 0.25 - grp.current.rotation.x) * 0.04
    halo.current.scale.setScalar(9 + Math.sin(t * 1.6) * 0.6)
    core.current.emissiveIntensity = 0.22 + Math.sin(t * 2) * 0.08
  })
  return (
    <group ref={grp} rotation={[0.15, 0, 0]}>
      <group position={[0, -1.7, 0]}>
        <mesh geometry={lathe} position={[0, 0.3, 0]}><meshStandardMaterial ref={core} color="#2c2c3a" emissive="#ff7a1f" emissiveIntensity={0.22} metalness={0.5} roughness={0.3} /></mesh>
        <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[2.4, 2.6, 0.3, 64]} /><meshStandardMaterial color="#3b2a4a" metalness={0.6} roughness={0.4} /></mesh>
      </group>
      <group ref={embers}><points geometry={ember}><pointsMaterial size={0.2} map={glow} alphaTest={0.01} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points></group>
      <mesh rotation={[0, 0, 0]}><torusGeometry args={[4.2, 0.045, 8, 160]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
      <mesh><torusGeometry args={[3.7, 0.02, 8, 160]} /><meshBasicMaterial color="#b57dff" toneMapped={false} /></mesh>
      <sprite ref={halo} position={[0, 0, -0.5]}><spriteMaterial map={glow} color="#ff7a2a" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      <pointLight position={[0, 1, 3]} color="#ffb060" intensity={60} />
      <pointLight position={[0, -2, -3]} color="#7d5cff" intensity={40} />
    </group>
  )
}

export default function Cosmos() {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0.4, 16], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.35} />
      <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.1}><Fire /></Float>
    </Canvas>
  )
}
