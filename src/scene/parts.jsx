import { useMemo, useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html, Line } from '@react-three/drei'
import * as THREE from 'three'
import { useShared, rng, glowTexture, lerp } from './util.js'
import { ZONES } from '../data.js'
import { useLang } from '../i18n.jsx'
import { isLow } from './quality.js'

const C = (hex) => new THREE.Color(hex)

/* ───────────── Sky, stars, moon, sun, lights ───────────── */
export function Sky() {
  const S = useShared()
  const { scene } = useThree()
  const hemi = useRef(), dir = useRef(), moon = useRef(), sun = useRef(), sunGlow = useRef(), starMat = useRef(), moonGlow = useRef()
  const cNight = useMemo(() => C('#03040b'), []), cMid = useMemo(() => C('#2b1a3f'), []), cDawn = useMemo(() => C('#e08a52'), [])
  const tmp = useMemo(() => new THREE.Color(), [])
  const stars = useMemo(() => {
    const r = rng(7), n = 1800, p = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const th = r() * Math.PI * 2, ph = Math.acos(r() * 0.95 + 0.05), R = 220
      p[i * 3] = R * Math.sin(ph) * Math.cos(th); p[i * 3 + 1] = R * Math.cos(ph) + 5; p[i * 3 + 2] = R * Math.sin(ph) * Math.sin(th)
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); return g
  }, [])
  const glow = useMemo(() => glowTexture(), [])

  useFrame(() => {
    const { dawn, h } = S.current
    if (dawn < 0.6) tmp.lerpColors(cNight, cMid, dawn / 0.6); else tmp.lerpColors(cMid, cDawn, (dawn - 0.6) / 0.4)
    if (!scene.background) scene.background = new THREE.Color()
    scene.background.copy(tmp)
    if (!scene.fog) scene.fog = new THREE.Fog(tmp, 45, 160)
    scene.fog.color.copy(tmp)
    if (hemi.current) { hemi.current.intensity = lerp(1.15, 1.4, dawn); hemi.current.color.copy(tmp).lerp(C('#8fa6ff'), 0.45 * (1 - dawn)) }
    if (dir.current) { dir.current.intensity = lerp(1.0, 1.8, dawn); dir.current.color.lerpColors(C('#9db4ff'), C('#ffb27a'), dawn) }
    if (starMat.current) starMat.current.opacity = Math.max(0, 1 - dawn * 1.25)
    const mt = Math.min(1, Math.max(0, (h - 20.5) / 9.5))
    if (moon.current) { moon.current.position.set(-60 + mt * 40, 95 * Math.sin(Math.PI * mt) + 6, -110 + mt * 30); moon.current.visible = dawn < 0.9 }
    if (moonGlow.current) moonGlow.current.material.opacity = (1 - dawn) * 0.55
    const sy = lerp(-10, 9, Math.pow(Math.min(1, Math.max(0, (h - 28.6) / 1.4)), 0.8))
    if (sun.current) { sun.current.position.set(95, sy, 5); sunGlow.current.scale.setScalar(55 + dawn * 40); sunGlow.current.material.opacity = Math.min(1, dawn * 1.3) }
  })

  return (
    <>
      <hemisphereLight ref={hemi} groundColor="#0a0a14" />
      <directionalLight ref={dir} position={[-30, 50, 20]} />
      <points geometry={stars}><pointsMaterial ref={starMat} size={1.7} sizeAttenuation={false} color="#dfe8ff" transparent depthWrite={false} fog={false} /></points>
      <group ref={moon}>
        <mesh><sphereGeometry args={[4.5, 32, 32]} /><meshBasicMaterial color="#f2f0e6" toneMapped={false} fog={false} /></mesh>
        <sprite ref={moonGlow} scale={[40, 40, 1]}><spriteMaterial map={glow} color="#9db8ff" transparent depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></sprite>
      </group>
      <group ref={sun}>
        <mesh><sphereGeometry args={[6, 32, 32]} /><meshBasicMaterial color="#ffb347" toneMapped={false} fog={false} /></mesh>
        <sprite ref={sunGlow}><spriteMaterial map={glow} color="#ff9a4a" transparent depthWrite={false} blending={THREE.AdditiveBlending} fog={false} /></sprite>
      </group>
    </>
  )
}

/* ───────────── Ground, beach, sea ───────────── */
const waterMat = () => new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uDeep: { value: C('#030b1a') }, uSky: { value: C('#03040b') }, uL: { value: new THREE.Vector3(-0.3, 0.8, -0.5).normalize() }, uLC: { value: C('#9db8ff') }, uFog: { value: C('#03040b') } },
  vertexShader: /* glsl */`
    uniform float uTime; varying vec3 vW; varying float vH; varying vec3 vN;
    void main(){
      vec3 p = position; float t = uTime;
      float dx = cos(p.x * 0.18 + t * 0.9) * 0.0504 + cos((p.x + p.y) * 0.55 + t * 1.7) * 0.0385 + cos(p.x * 1.3 - t * 2.3) * 0.0325;
      float dy = -sin(p.y * 0.22 + t * 0.7) * 0.0484 + cos((p.x + p.y) * 0.55 + t * 1.7) * 0.0385;
      vN = normalize(vec3(-dx, 1.0, dy));
      float h = sin(p.x * 0.18 + uTime * 0.9) * 0.28 + cos(p.y * 0.22 + uTime * 0.7) * 0.22 + sin((p.x + p.y) * 0.55 + uTime * 1.7) * 0.07 + sin(p.x * 1.3 - uTime * 2.3) * 0.025;
      p.z += h; vH = h;
      vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,
  fragmentShader: /* glsl */`
    uniform float uTime; uniform vec3 uDeep, uSky, uL, uLC, uFog; varying vec3 vW; varying float vH; varying vec3 vN;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    void main(){
      vec3 n = normalize(vN + vec3(sin(vW.x * 2.1 + uTime * 1.3) * 0.05 + sin((vW.x + vW.z) * 4.3 + uTime * 1.9) * 0.025, 0.0, cos(vW.z * 2.7 + uTime * 1.7) * 0.05 + sin(vW.z * 5.1 - uTime * 2.2) * 0.02));
      vec3 v = normalize(cameraPosition - vW);
      float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
      vec3 col = mix(uDeep, uDeep * 0.5 + uSky * 0.9 + vec3(0.01, 0.025, 0.05), clamp(fr, 0.0, 1.0) * 0.85);
      vec3 r = reflect(-v, n);
      float sp = pow(max(dot(r, uL), 0.0), 260.0) * 5.0 + pow(max(dot(r, uL), 0.0), 40.0) * 0.12;
      float glint = 0.0;
      col += uLC * (sp + glint);
      float foam = smoothstep(0.45, 0.62, vH) * 0.5;
      foam += smoothstep(3.0, 0.0, vW.x - 26.5) * step(26.5, vW.x) * (0.2 + 0.2 * sin(vW.z * 0.8 + uTime * 1.6));
      col = mix(col, vec3(0.6, 0.66, 0.8) * (0.18 + uLC * 0.25), clamp(foam, 0.0, 1.0) * 0.45);
      float d = length(vW - cameraPosition);
      col = mix(col, uFog, smoothstep(70.0, 170.0, d));
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
})

function kolamGround() {
  const S = 2048, c = S / 2
  const mk = (bg, line) => {
    const cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d')
    g.fillStyle = bg; g.fillRect(0, 0, S, S)
    if (bg !== '#000') { const r = rng(3); for (let i = 0; i < 30000; i++) { const v = 18 + r() * 10; g.fillStyle = `rgb(${v},${v - 2},${v + 6})`; g.fillRect(r() * S, r() * S, 2, 2) } }
    g.save(); g.translate(c, c); g.strokeStyle = line; g.fillStyle = line; g.lineCap = 'round'
    for (const [R, w] of [[300, 5], [318, 2], [640, 4], [980, 6], [1000, 2]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke() }
    g.lineWidth = 4
    for (let i = 0; i < 16; i++) { g.save(); g.rotate((i / 16) * Math.PI * 2); g.beginPath(); g.moveTo(0, 330); g.quadraticCurveTo(-120, 480, 0, 630); g.quadraticCurveTo(120, 480, 0, 330); g.stroke(); g.restore() }
    for (let i = 0; i < 24; i++) { g.save(); g.rotate((i / 24) * Math.PI * 2 + 0.13); g.beginPath(); g.moveTo(0, 660); g.quadraticCurveTo(-90, 800, 0, 960); g.quadraticCurveTo(90, 800, 0, 660); g.stroke(); g.restore() }
    for (const [R, n] of [[810, 48], [1030, 96]]) for (let i = 0; i < n; i++) { const a = (i / n) * 6.283; g.beginPath(); g.arc(Math.cos(a) * R, Math.sin(a) * R, 7, 0, 7); g.fill() }
    g.restore()
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t
  }
  return { map: mk('#15131c', 'rgba(255,214,140,.55)'), glow: mk('#000', '#ffc46b') }
}

export function Terrain() {
  const S = useShared()
  const seaGeo = useMemo(() => new THREE.PlaneGeometry(170, 140, isLow() ? 110 : 220, isLow() ? 90 : 180), [])
  const water = useMemo(waterMat, [])
  const kolam = useMemo(kolamGround, [])
  const plaza = useRef()
  const moonL = useMemo(() => new THREE.Vector3(-0.35, 0.75, -0.55).normalize(), []), sunL = useMemo(() => new THREE.Vector3(1, 0.06, 0.02).normalize(), [])
  useFrame(({ clock, scene }) => {
    const { dawn, act } = S.current, u = water.uniforms
    u.uTime.value = clock.elapsedTime
    if (scene.background) { u.uSky.value.copy(scene.background); u.uFog.value.copy(scene.background) }
    u.uDeep.value.lerpColors(C('#030b1a'), C('#3a2230'), dawn)
    u.uL.value.lerpVectors(moonL, sunL, dawn).normalize()
    u.uLC.value.lerpColors(C('#7f9dff'), C('#ffb070'), dawn).multiplyScalar(0.7 + dawn * 1.6)
    if (plaza.current) plaza.current.emissiveIntensity = (0.6 + act.crowd * 1.6) * (1 - dawn * 0.6) + Math.sin(clock.elapsedTime * 1.5) * 0.1
  })
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[-24, -0.02, 0]}><planeGeometry args={[90, 100]} /><meshStandardMaterial color="#14121b" roughness={1} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[-6, 0.02, 0]}><circleGeometry args={[27, 96]} />
        <meshStandardMaterial ref={plaza} map={kolam.map} emissiveMap={kolam.glow} emissive="#ffffff" emissiveIntensity={1} roughness={0.85} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[18.5, 0, 0]}><planeGeometry args={[16, 100]} /><meshStandardMaterial color="#3b3133" roughness={1} /></mesh>
      <mesh rotation-x={-Math.PI / 2} position={[105, -0.7, 0]} geometry={seaGeo} material={water} />
    </group>
  )
}

/* ───────────── Fireworks over the sea (peak hours) ───────────── */
export function Fireworks({ bursts = 6, per = 160 }) {
  const S = useShared()
  const N = bursts * per
  const { geo, st } = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(50, 30, 0), 120)
    return { geo: g, st: { vel: new Float32Array(N * 3), base: new Float32Array(N * 3), b: Array.from({ length: bursts }, () => ({ t: 99, life: 2.6 })), next: 0 } }
  }, [N, bursts])
  const glow = useMemo(() => glowTexture(), [])
  const pal = useMemo(() => ['#ff4a1c', '#ffc21a', '#ff2e7e', '#fff1c4', '#7a8cff', '#ffc21a'].map((h) => C(h)), [])
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05)
    const { act, dawn } = S.current, p = geo.attributes.position.array, c = geo.attributes.color.array
    const rate = Math.max(0, act.main - 0.35) * 2.4 * (1 - dawn)
    st.next -= dt
    if (rate > 0.05 && st.next <= 0) {
      const k = st.b.findIndex((b) => b.t > b.life)
      if (k >= 0) {
        const b = st.b[k]; b.t = 0; b.life = 2.2 + Math.random() * 0.8
        const ox = -24 + Math.random() * 36, oy = 12 + Math.random() * 9, oz = -36 - Math.random() * 20, sp = 7 + Math.random() * 6
        const ca = pal[(Math.random() * pal.length) | 0], cb = pal[(Math.random() * pal.length) | 0]
        for (let i = 0; i < per; i++) {
          const j = (k * per + i) * 3, u = Math.random() * 2 - 1, th = Math.random() * 6.283, s = Math.sqrt(1 - u * u), m = sp * (0.88 + Math.random() * 0.24)
          p[j] = ox; p[j + 1] = oy; p[j + 2] = oz
          st.vel[j] = s * Math.cos(th) * m; st.vel[j + 1] = u * m; st.vel[j + 2] = s * Math.sin(th) * m
          const cc = i % 4 ? ca : cb; st.base[j] = cc.r; st.base[j + 1] = cc.g; st.base[j + 2] = cc.b
        }
      }
      st.next = 0.35 + Math.random() / rate
    }
    for (let k = 0; k < bursts; k++) {
      const b = st.b[k]
      if (b.t > b.life + 0.5) continue
      b.t += dt
      const f = Math.max(0, 1 - b.t / b.life), drag = Math.pow(0.2, dt)
      for (let i = 0; i < per; i++) {
        const j = (k * per + i) * 3
        st.vel[j] *= drag; st.vel[j + 1] = st.vel[j + 1] * drag - 5 * dt; st.vel[j + 2] *= drag
        p[j] += st.vel[j] * dt; p[j + 1] += st.vel[j + 1] * dt; p[j + 2] += st.vel[j + 2] * dt
        const br = f * f * (3 + 1.5 * Math.sin(b.t * 28 + i * 1.7)) + (b.t < 0.12 ? 6 : 0)
        c[j] = st.base[j] * br; c[j + 1] = st.base[j + 1] * br; c[j + 2] = st.base[j + 2] * br
      }
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true
  })
  return <points geometry={geo} frustumCulled={false}><pointsMaterial map={glow} size={1.4} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} fog={false} /></points>
}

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
  const trunk = useMemo(() => new THREE.CylinderGeometry(0.18, 0.3, 1, 6), [])
  const leaf = useMemo(() => { const g = new THREE.ConeGeometry(0.5, 3.4, 4); g.rotateZ(-Math.PI / 2); g.translate(1.7, 0, 0); g.scale(1, 0.18, 1); return g }, [])
  const mTrunk = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2118', roughness: 1 }), [])
  const mLeaf = useMemo(() => new THREE.MeshStandardMaterial({ color: '#16402a', roughness: 0.9, side: THREE.DoubleSide }), [])
  return (
    <group>
      {palms.map((p, i) => (
        <group key={i} position={[p.x, 0, p.z]} rotation={[0, p.rot, p.lean]}>
          <mesh geometry={trunk} material={mTrunk} position={[0, p.h / 2, 0]} scale={[1, p.h, 1]} />
          <group position={[0, p.h, 0]}>
            {[0, 1, 2, 3, 4, 5, 6].map((k) => (
              <mesh key={k} geometry={leaf} material={mLeaf} rotation={[0, (k / 7) * Math.PI * 2, -0.35 - (k % 2) * 0.25]} />
            ))}
          </group>
        </group>
      ))}
    </group>
  )
}

/* ───────────── Trishul ───────────── */
export function Trishul({ scale = 1, color = '#d9a441', glow = 1 }) {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color, metalness: 0.9, roughness: 0.28, emissive: color, emissiveIntensity: 0.35 * glow }), [color, glow])
  return (
    <group scale={scale}>
      <mesh material={mat} position={[0, 2.2, 0]}><cylinderGeometry args={[0.1, 0.12, 4.4, 10]} /></mesh>
      <mesh material={mat} position={[0, 5.1, 0]}><coneGeometry args={[0.22, 1.3, 10]} /></mesh>
      <mesh material={mat} position={[0, 4.5, 0]}><cylinderGeometry args={[0.1, 0.1, 1.3, 8]} /></mesh>
      <mesh material={mat} position={[0, 3.7, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.85, 0.08, 8, 28, Math.PI]} /></mesh>
      {[-0.85, 0.85].map((x) => (
        <group key={x}>
          <mesh material={mat} position={[x, 4.0, 0]}><cylinderGeometry args={[0.07, 0.07, 0.6, 8]} /></mesh>
          <mesh material={mat} position={[x, 4.6, 0]}><coneGeometry args={[0.17, 0.75, 10]} /></mesh>
        </group>
      ))}
      <mesh material={mat} position={[0, 2.9, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.28, 0.28, 0.1, 12]} /></mesh>
      <mesh position={[0.34, 2.45, 0]} rotation={[0, 0, -0.15]}><planeGeometry args={[0.28, 1.4]} /><meshBasicMaterial color="#b3202a" side={THREE.DoubleSide} /></mesh>
    </group>
  )
}

/* ───────────── Main stage ───────────── */
function useLedTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 400
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace
    const draw = () => {
      const g = c.getContext('2d')
      const bg = g.createLinearGradient(0, 0, 0, 400); bg.addColorStop(0, '#1b0e3a'); bg.addColorStop(1, '#4a1766')
      g.fillStyle = bg; g.fillRect(0, 0, 1024, 400)
      g.strokeStyle = 'rgba(255,200,110,.18)'; g.lineWidth = 2
      for (let i = 1; i < 9; i++) { g.beginPath(); g.arc(512, 440, i * 48, Math.PI, 0); g.stroke() }
      g.textAlign = 'center'; g.fillStyle = '#ffd68a'; g.shadowColor = '#ff9a2f'; g.shadowBlur = 24
      g.font = '800 118px "Anek Tamil", sans-serif'; g.fillText('மகா சிவராத்திரி', 512, 190)
      g.font = '400 64px Anton, sans-serif'; g.fillText('MAHA SHIVA RATHI', 512, 290)
      g.font = '600 28px "Space Grotesk", sans-serif'; g.shadowBlur = 0; g.fillStyle = '#f5d9ff'; g.fillText('TRINCOMALEE  ·  SRI LANKA', 512, 352)
      tex.needsUpdate = true
    }
    draw()
    if (document.fonts) document.fonts.load('800 60px "Anek Tamil"').then(() => document.fonts.load('400 40px Anton')).then(draw).catch(() => {})
    return tex
  }, [])
}

// Stage faces +x (toward the crowd). Local -x is the back of the stage.
export function MainStage() {
  const S = useShared()
  const led = useLedTexture()
  const beams = useRef([]), screenMat = useRef(), ring = useRef()
  const beamGeo = useMemo(() => { const g = new THREE.ConeGeometry(2.6, 46, 24, 1, true); g.rotateX(Math.PI); g.translate(0, 23, 0); return g }, [])
  const cols = ['#ffbf5e', '#b57dff', '#5ee0ff', '#ff6fb0', '#ffbf5e', '#7dffb2', '#b57dff', '#5ee0ff']
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, a = S.current.act.main
    beams.current.forEach((b, i) => {
      if (!b) return
      const dirn = i % 2 ? 1 : -1
      b.rotation.z = Math.sin(t * 0.7 + i) * 0.55 * dirn + (i - 3.5) * 0.09
      b.rotation.x = Math.cos(t * 0.5 + i * 1.7) * 0.4
      b.material.opacity = 0.03 + a * 0.13 * (0.7 + 0.3 * Math.sin(t * 3 + i))
    })
    if (screenMat.current) screenMat.current.emissiveIntensity = 0.5 + a * 0.9
    if (ring.current) ring.current.rotation.z = t * 0.25
  })
  return (
    <group position={[-17, 0, 0]}>
      <mesh position={[0, 0.7, 0]}><boxGeometry args={[9, 1.4, 17]} /><meshStandardMaterial color="#1b1824" roughness={0.6} metalness={0.3} /></mesh>
      <mesh position={[4.52, 0.7, 0]}><boxGeometry args={[0.06, 0.18, 17]} /><meshBasicMaterial color="#d9a441" toneMapped={false} /></mesh>
      <mesh position={[-3.35, 7.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[14, 5.5]} />
        <meshStandardMaterial ref={screenMat} map={led} emissiveMap={led} emissive="#ffffff" emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
      <mesh position={[-3.45, 7.2, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[14.6, 6.1]} /><meshStandardMaterial color="#0a0a10" /></mesh>
      {[-7.4, 7.4].map((z) => (<mesh key={z} position={[-3.2, 5, z]}><boxGeometry args={[0.5, 10, 0.5]} /><meshStandardMaterial color="#2a2735" metalness={0.8} roughness={0.35} /></mesh>))}
      <mesh position={[-1.2, 10.1, 0]}><boxGeometry args={[4.6, 0.6, 16.4]} /><meshStandardMaterial color="#2a2735" metalness={0.8} roughness={0.35} /></mesh>
      <mesh position={[1.1, 9.5, 0]}><boxGeometry args={[0.35, 0.35, 16]} /><meshStandardMaterial color="#3a3745" metalness={0.8} roughness={0.35} /></mesh>
      <group position={[-1.2, 10.4, 0]} rotation={[0, Math.PI / 2, 0]}>
        <Trishul scale={1.55} />
        <mesh ref={ring} position={[0, 3.9, 0]}><torusGeometry args={[3.6, 0.07, 8, 80]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
      </group>
      {[-9.4, 9.4].map((z) => (
        <group key={z} position={[1.4, 1.4, z]}>
          {[0, 1.35, 2.7].map((y) => (<mesh key={y} position={[0, y + 0.7, 0]}><boxGeometry args={[1.6, 1.3, 1.9]} /><meshStandardMaterial color="#0f0f16" roughness={0.7} /></mesh>))}
        </group>
      ))}
      {cols.map((c, i) => (
        <mesh key={i} ref={(el) => (beams.current[i] = el)} geometry={beamGeo} position={[0.2, 9.8, -7 + i * 2]}>
          <meshBasicMaterial color={c} transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} fog={false} />
        </mesh>
      ))}
      <pointLight position={[3, 6, 0]} color="#b57dff" intensity={120} distance={26} />
    </group>
  )
}

/* ───────────── Crowd ───────────── */
export function Crowd({ count = 900 }) {
  const S = useShared()
  const body = useRef(), lamp = useRef(), frame = useRef(0)
  const data = useMemo(() => {
    const r = rng(11), a = []
    for (let i = 0; i < count; i++) {
      const x = -11.5 + Math.pow(r(), 0.8) * 13, z = (r() - 0.5) * 20 * (0.55 + ((x + 11.5) / 13) * 0.45)
      a.push({ x, z, ph: r() * 6.28, sp: 1.2 + r() * 1.6, lamp: r() < 0.4 })
    }
    return a
  }, [count])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => {
    const cs = ['#f4efe6', '#e6a24a', '#d97a3a', '#f0c9e6', '#cfd9ff', '#f7e08a']
    data.forEach((d, i) => body.current.setColorAt(i, C(cs[i % cs.length])))
    body.current.instanceColor.needsUpdate = true
  }, [data])
  useFrame(({ clock }) => {
    if ((frame.current++ & 1) === 0) return
    const t = clock.elapsedTime, a = S.current.act.main, c = S.current.act.crowd
    data.forEach((d, i) => {
      const jump = Math.max(0, Math.sin(t * d.sp * 2.2 + d.ph)) * 0.35 * a + Math.sin(t * 0.9 + d.ph) * 0.04
      dummy.position.set(d.x, 0.55 + jump, d.z); dummy.rotation.set(0, 0, Math.sin(t * d.sp + d.ph) * 0.12 * (0.4 + a)); dummy.scale.setScalar(1); dummy.updateMatrix()
      body.current.setMatrixAt(i, dummy.matrix)
      // raised phone-lights / diyas, hands go up when the music is loud
      dummy.position.set(d.x + 0.1, 1.5 + jump + (a > 0.5 ? 0.45 + Math.sin(t * 5 + i) * 0.15 : 0), d.z)
      dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(d.lamp ? 1 : 0.0001); dummy.updateMatrix()
      lamp.current.setMatrixAt(i, dummy.matrix)
    })
    body.current.instanceMatrix.needsUpdate = true; lamp.current.instanceMatrix.needsUpdate = true
    lamp.current.material.opacity = 0.5 + c * 0.5
  })
  return (
    <group>
      <instancedMesh ref={body} args={[undefined, undefined, count]}>
        <capsuleGeometry args={[0.24, 0.62, 2, 6]} /><meshStandardMaterial roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={lamp} args={[undefined, undefined, count]}>
        <sphereGeometry args={[0.1, 6, 6]} /><meshBasicMaterial color="#ffc46b" toneMapped={false} transparent />
      </instancedMesh>
    </group>
  )
}

/* ───────────── Puja sanctum ───────────── */
export function Puja() {
  const S = useShared()
  const flames = useRef([]), lingam = useRef(), aura = useRef(), sparks = useRef()
  const lathe = useMemo(() => {
    const pts = [[0, 0], [1.05, 0], [1.1, 0.12], [0.62, 0.3], [0.58, 0.6], [0.58, 1.9], [0.5, 2.15], [0.3, 2.35], [0, 2.4]].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 40)
  }, [])
  const glow = useMemo(() => glowTexture(), [])
  const spark = useMemo(() => {
    const r = rng(5), n = 90, p = new Float32Array(n * 3), v = new Float32Array(n)
    for (let i = 0; i < n; i++) { const a = r() * 6.28, d = r() * 2.4; p[i * 3] = Math.cos(a) * d; p[i * 3 + 1] = r() * 9; p[i * 3 + 2] = Math.sin(a) * d; v[i] = 0.5 + r() }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.userData.v = v; return g
  }, [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, a = S.current.act.puja
    flames.current.forEach((f, i) => { if (f) { const s = 0.7 + a * 0.9 + Math.sin(t * 9 + i * 1.9) * 0.16; f.scale.set(s * 0.8, s * 1.4, s * 0.8) } })
    if (aura.current) { aura.current.material.opacity = 0.2 + a * 0.5 + Math.sin(t * 2) * 0.05; aura.current.scale.setScalar(9 + a * 4 + Math.sin(t * 2) * 0.4) }
    if (lingam.current) lingam.current.emissiveIntensity = 0.1 + a * 0.3
    const p = spark.attributes.position, v = spark.userData.v
    for (let i = 0; i < p.count; i++) { let y = p.array[i * 3 + 1] + dt * v[i] * (0.6 + a); if (y > 9) y = 0; p.array[i * 3 + 1] = y }
    p.needsUpdate = true
    if (sparks.current) sparks.current.material.opacity = 0.2 + a * 0.8
  })
  return (
    <group position={[-3, 0, -14]}>
      <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[6.2, 6.6, 0.4, 48]} /><meshStandardMaterial color="#2a2438" roughness={0.7} /></mesh>
      <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[3.5, 3.8, 0.4, 48]} /><meshStandardMaterial color="#3a3148" roughness={0.6} /></mesh>
      <mesh geometry={lathe} position={[0, 0.65, 0]}><meshStandardMaterial ref={lingam} color="#3a3a4a" emissive="#ffb347" emissiveIntensity={0.4} roughness={0.35} metalness={0.4} /></mesh>
      {[0, 1, 2, 3].map((i) => { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; return (<mesh key={i} position={[Math.cos(a) * 5.2, 3.2, Math.sin(a) * 5.2]}><cylinderGeometry args={[0.28, 0.34, 6, 10]} /><meshStandardMaterial color="#6d4a2b" roughness={0.8} /></mesh>) })}
      <mesh position={[0, 7.6, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[7.4, 2.4, 4]} /><meshStandardMaterial color="#7a3a1d" roughness={0.8} /></mesh>
      <mesh position={[0, 9.1, 0]}><coneGeometry args={[0.35, 1.4, 8]} /><meshStandardMaterial color="#d9a441" metalness={0.9} roughness={0.3} /></mesh>
      {Array.from({ length: 28 }).map((_, i) => { const a = (i / 28) * Math.PI * 2, r = 5.9; return (
        <group key={i} position={[Math.cos(a) * r, 0.5, Math.sin(a) * r]}>
          <mesh><cylinderGeometry args={[0.18, 0.12, 0.12, 8]} /><meshStandardMaterial color="#8a4a22" /></mesh>
          <mesh ref={(el) => (flames.current[i] = el)} position={[0, 0.22, 0]}><sphereGeometry args={[0.12, 8, 8]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
        </group>) })}
      <sprite ref={aura} position={[0, 2, 0]}><spriteMaterial map={glow} color="#ff9d3b" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      <points ref={sparks} geometry={spark} position={[0, 0.5, 0]}><pointsMaterial size={0.22} color="#ffcf7a" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>
      <pointLight position={[0, 3, 0]} color="#ff9d3b" intensity={90} distance={24} />
    </group>
  )
}

/* ───────────── Dance stage ───────────── */
export function DanceStage() {
  const S = useShared()
  const ring = useRef(), dancers = useRef(), edge = useRef()
  const arms = useRef([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, a = S.current.act.dance
    if (dancers.current) dancers.current.rotation.y = t * (0.3 + a * 0.9)
    arms.current.forEach((m, i) => { if (m) m.rotation.z = Math.sin(t * 3 + i) * (0.4 + a * 0.9) })
    if (ring.current) ring.current.rotation.z = t * 0.4
    if (edge.current) edge.current.material.color.setHSL(0.08 + 0.1 * Math.sin(t * 0.5), 1, 0.35 + a * 0.3)
  })
  return (
    <group position={[-4, 0, 14]}>
      <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[5, 5.3, 0.7, 48]} /><meshStandardMaterial color="#201b2c" roughness={0.5} metalness={0.3} /></mesh>
      <mesh ref={edge} position={[0, 0.72, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[5, 0.07, 6, 70]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
      <mesh position={[0, 0.72, 0]} rotation-x={-Math.PI / 2}><ringGeometry args={[1.2, 3.8, 48, 1]} /><meshBasicMaterial color="#6a2a8a" transparent opacity={0.35} side={THREE.DoubleSide} /></mesh>
      <group ref={dancers} position={[0, 0.7, 0]}>
        {Array.from({ length: 7 }).map((_, i) => { const a = (i / 7) * Math.PI * 2; return (
          <group key={i} position={[Math.cos(a) * 2.6, 0, Math.sin(a) * 2.6]} rotation={[0, -a, 0]}>
            <mesh position={[0, 0.95, 0]}><capsuleGeometry args={[0.2, 0.9, 3, 8]} /><meshStandardMaterial color={i % 2 ? '#d9a441' : '#c0392b'} emissive={i % 2 ? '#6a4a10' : '#5a1010'} /></mesh>
            <mesh position={[0, 1.95, 0]}><sphereGeometry args={[0.2, 10, 10]} /><meshStandardMaterial color="#d6a47e" /></mesh>
            <mesh ref={(el) => (arms.current[i] = el)} position={[0, 1.45, 0]}><boxGeometry args={[1.4, 0.07, 0.07]} /><meshStandardMaterial color="#d6a47e" /></mesh>
          </group>) })}
      </group>
      <mesh ref={ring} position={[0, 7, -5.2]}><torusGeometry args={[2.6, 0.06, 8, 60]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
      <mesh position={[0, 3.4, -5.2]}><boxGeometry args={[0.25, 6.4, 0.25]} /><meshStandardMaterial color="#3a3148" /></mesh>
      <pointLight position={[0, 5, 0]} color="#ff7ab0" intensity={55} distance={20} />
    </group>
  )
}

/* ───────────── Sunrise shore ───────────── */
export function Sunrise() {
  const S = useShared()
  const mats = useRef(), gate = useRef()
  const rows = useMemo(() => { const a = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 15; c++) a.push([13 - r * 1.2, (c - 7) * 1.35 - (r % 2) * 0.3 + 2, (r + c) % 3]); return a }, [])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  useEffect(() => {
    rows.forEach(([x, z, k], i) => { dummy.position.set(x, 0.04, z); dummy.rotation.set(-Math.PI / 2, 0, 0); dummy.updateMatrix(); mats.current.setMatrixAt(i, dummy.matrix); mats.current.setColorAt(i, C(['#e8923a', '#f3ead8', '#b86a2a'][k])) })
    mats.current.instanceMatrix.needsUpdate = true; mats.current.instanceColor.needsUpdate = true
  }, [rows, dummy])
  useFrame(({ clock }) => { const a = S.current.act.sunrise; if (gate.current) gate.current.material.color.setHSL(0.08, 1, 0.3 + a * 0.35 + Math.sin(clock.elapsedTime * 2) * 0.03) })
  return (
    <group>
      <instancedMesh ref={mats} args={[undefined, undefined, rows.length]}><planeGeometry args={[0.7, 1.7]} /><meshStandardMaterial roughness={1} side={THREE.DoubleSide} /></instancedMesh>
      <group position={[18.5, 0, 2]} rotation={[0, Math.PI / 2, 0]}>
        <mesh ref={gate} position={[0, 5.2, 0]}><torusGeometry args={[4.6, 0.14, 10, 80]} /><meshBasicMaterial color="#ffb347" toneMapped={false} /></mesh>
        <mesh position={[-4.6, 2.6, 0]}><cylinderGeometry args={[0.18, 0.22, 5.2, 8]} /><meshStandardMaterial color="#d9a441" metalness={0.8} roughness={0.3} /></mesh>
        <mesh position={[4.6, 2.6, 0]}><cylinderGeometry args={[0.18, 0.22, 5.2, 8]} /><meshStandardMaterial color="#d9a441" metalness={0.8} roughness={0.3} /></mesh>
      </group>
      <pointLight position={[14, 3, 2]} color="#ffa05a" intensity={40} distance={22} />
    </group>
  )
}

/* ───────────── Food court ───────────── */
export function Food() {
  const bulbs = useMemo(() => Array.from({ length: 22 }, (_, i) => { const t = i / 21; return [-5 + t * 24, 4.9 - Math.sin(t * Math.PI) * 0.6 + Math.sin(t * Math.PI * 6) * -0.2, 0] }), [])
  return (
    <group position={[4, 0, -14]}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} position={[i * 4 - 2, 0, i % 2 ? 2.5 : 0]}>
          <mesh position={[0, 1.1, 0]}><boxGeometry args={[3, 2.2, 2.2]} /><meshStandardMaterial color="#3b2c24" roughness={0.9} /></mesh>
          <mesh position={[0, 2.7, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.5, 1, 4]} /><meshStandardMaterial color={['#e8923a', '#b3202a', '#d9a441', '#6a2a8a', '#2a7a6a'][i]} /></mesh>
          <mesh position={[0, 1.4, 1.12]}><planeGeometry args={[2.2, 0.9]} /><meshBasicMaterial color="#ffd68a" toneMapped={false} /></mesh>
        </group>))}
      <group position={[0, 0, -3]}>{bulbs.map((b, i) => (<mesh key={i} position={b}><sphereGeometry args={[0.12, 6, 6]} /><meshBasicMaterial color="#ffd27a" toneMapped={false} /></mesh>))}</group>
      <pointLight position={[8, 4, 0]} color="#ffb060" intensity={50} distance={22} />
    </group>
  )
}

/* ───────────── Patron lounge ───────────── */
export function Vip() {
  return (
    <group position={[-16, 0, -11]}>
      <mesh position={[0, 0.9, 0]}><boxGeometry args={[7, 1.8, 5]} /><meshStandardMaterial color="#201b2c" roughness={0.5} metalness={0.4} /></mesh>
      <mesh position={[0, 3.9, 0]}><boxGeometry args={[7.4, 0.2, 5.4]} /><meshStandardMaterial color="#d9a441" metalness={0.9} roughness={0.3} /></mesh>
      {[[-3.4, -2.4], [3.4, -2.4], [-3.4, 2.4], [3.4, 2.4]].map(([x, z], i) => (<mesh key={i} position={[x, 2.85, z]}><cylinderGeometry args={[0.12, 0.12, 2.1, 8]} /><meshStandardMaterial color="#d9a441" metalness={0.9} roughness={0.3} /></mesh>))}
      <mesh position={[0, 2.8, 0]}><boxGeometry args={[6.4, 1.8, 4.4]} /><meshStandardMaterial color="#88b6ff" transparent opacity={0.12} roughness={0.1} metalness={0.8} depthWrite={false} /></mesh>
      <pointLight position={[0, 3, 0]} color="#ffd68a" intensity={30} distance={14} />
    </group>
  )
}

/* ───────────── Gopuram entrance ───────────── */
export function Gate() {
  const tiers = [[6.4, 1.6], [5.6, 1.5], [4.8, 1.4], [4.0, 1.3], [3.2, 1.2], [2.4, 1.1]]
  let y = 1.8
  return (
    <group position={[-26, 0, 15]} rotation={[0, -0.5, 0]}>
      <mesh position={[0, 0.9, 0]}><boxGeometry args={[7.2, 1.8, 4]} /><meshStandardMaterial color="#8b5a34" roughness={0.9} /></mesh>
      <mesh position={[0, 0.9, 2.02]}><boxGeometry args={[2.2, 1.6, 0.1]} /><meshBasicMaterial color="#120c08" /></mesh>
      {tiers.map(([w, h], i) => { const cy = y + h / 2; y += h; return (
        <group key={i}>
          <mesh position={[0, cy, 0]}><boxGeometry args={[w, h, w * 0.5]} /><meshStandardMaterial color={['#a8643a', '#c47a45', '#d98e55', '#e8a063', '#f0b070', '#f7c080'][i]} roughness={0.85} /></mesh>
          <mesh position={[0, cy, w * 0.26]}><boxGeometry args={[w * 0.55, h * 0.45, 0.08]} /><meshBasicMaterial color="#ffd68a" toneMapped={false} /></mesh>
        </group>) })}
      <mesh position={[0, y + 0.55, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.55, 0.55, 2.4, 14]} /><meshStandardMaterial color="#d9a441" metalness={0.8} roughness={0.35} /></mesh>
      {[-0.7, 0, 0.7].map((x) => (<mesh key={x} position={[x, y + 1.5, 0]}><coneGeometry args={[0.12, 0.6, 8]} /><meshStandardMaterial color="#ffd68a" emissive="#ffb347" /></mesh>))}
      <pointLight position={[0, 3, 4]} color="#ffb060" intensity={60} distance={20} />
    </group>
  )
}

/* ───────────── Paths between zones ───────────── */
export function Paths() {
  const lines = useMemo(() => {
    const p = (id) => { const z = ZONES.find((z) => z.id === id).pos; return new THREE.Vector3(z[0], 0.08, z[2]) }
    const route = [['gate', 'crowd'], ['crowd', 'main'], ['crowd', 'puja'], ['crowd', 'dance'], ['puja', 'food'], ['crowd', 'sunrise'], ['main', 'vip']]
    return route.map(([a, b]) => { const A = p(a), B = p(b); const m = A.clone().add(B).multiplyScalar(0.5); return new THREE.QuadraticBezierCurve3(A, m, B).getPoints(30) })
  }, [])
  return <group>{lines.map((pts, i) => (<Line key={i} points={pts} color="#ffb347" lineWidth={1.4} transparent opacity={0.3} dashed dashSize={0.8} gapSize={0.6} />))}</group>
}

/* ───────────── Clickable pins ───────────── */
const PIN_Y = { main: 17, puja: 11, gate: 13, sunrise: 10 }
export function Pins({ selected, onSelect, t }) {
  return (
    <>
      {ZONES.map((z) => (
        <Html key={z.id} position={[z.pos[0], PIN_Y[z.id] || 7, z.pos[2]]} center zIndexRange={[20, 0]}>
          <button className={`pin ${selected === z.id ? 'on' : ''}`} onClick={() => onSelect(z.id)} aria-label={t(z.name)}>
            <span className="pin-n">{z.n}</span><span className="pin-l">{t(z.name)}</span>
          </button>
        </Html>
      ))}
    </>
  )
}

/* ───────────── Fly-to camera ───────────── */
export function CameraRig({ focus }) {
  const { camera, controls } = useThree()
  const fly = useRef(null)
  useEffect(() => { if (focus) fly.current = { pos: new THREE.Vector3(...focus.pos), tgt: new THREE.Vector3(...focus.target) } }, [focus])
  useEffect(() => {
    if (!controls) return
    const stop = () => { fly.current = null }
    controls.addEventListener('start', stop)
    return () => controls.removeEventListener('start', stop)
  }, [controls])
  useFrame((_, dt) => {
    const f = fly.current; if (!f || !controls) return
    const k = 1 - Math.exp(-3.2 * dt)
    camera.position.lerp(f.pos, k); controls.target.lerp(f.tgt, k); controls.update()
    if (camera.position.distanceTo(f.pos) < 0.08) fly.current = null
  })
  return null
}
