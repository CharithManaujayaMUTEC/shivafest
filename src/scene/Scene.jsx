import { useRef, useState, memo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerformanceMonitor } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { SceneCtx, activity, smooth } from './util.js'
import { isLow } from './quality.js'
import { Sky, Terrain, MainStage, Crowd, Puja, DanceStage, Sunrise, Paths, Pins, CameraRig, Fireworks } from './parts.jsx'
import { Gate, Food, Vip, Palms } from './detail.jsx'

const LOW = isLow()

// damps the slider hour + per-zone activity into one shared mutable object
function Clock({ hourRef, shared }) {
  useFrame((_, dt) => {
    const S = shared.current, k = 1 - Math.exp(-4 * dt)
    S.h += (hourRef.current - S.h) * k
    S.dawn = smooth(28, 30, S.h)
    const target = activity(hourRef.current)
    for (const id in target) S.act[id] += (target[id] - S.act[id]) * k
  })
  return null
}

export default memo(function Scene({ hourRef, selected, onSelect, focus, idle, active = true, t = (s) => s }) {
  // drops bloom + resolution by itself if this machine can't hold the frame rate
  const [lite, setLite] = useState(LOW)
  const shared = useRef({ h: 21, dawn: 0, act: { gate: 1, puja: 1, crowd: 0.45, main: 0.12, dance: 0.15, food: 0.7, vip: 0.4, sunrise: 0.1 } })
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={LOW ? [1, 1.25] : lite ? 1 : [1, 1.5]} camera={{ position: [30, 30, 46], fov: 42, near: 0.5, far: 600 }}
      gl={{ antialias: LOW, powerPreference: 'high-performance' }}>
      <PerformanceMonitor flipflops={1} onDecline={() => setLite(true)} onFallback={() => setLite(true)} />
      <SceneCtx.Provider value={shared}>
        <Clock hourRef={hourRef} shared={shared} />
        <Sky /><Terrain /><Palms /><Paths />
        <Gate /><Puja /><MainStage /><Crowd count={LOW ? 420 : 900} /><DanceStage /><Sunrise /><Food /><Vip />
        <Fireworks bursts={LOW ? 3 : 7} per={LOW ? 90 : 170} />
        <Pins selected={selected} onSelect={onSelect} t={t} />
        <OrbitControls makeDefault enableDamping dampingFactor={0.06} target={[-2, 2, 0]} minDistance={8} maxDistance={85} maxPolarAngle={Math.PI / 2.08} autoRotate={idle} autoRotateSpeed={0.35} />
        <CameraRig focus={focus} />
        {!lite && (
          <EffectComposer multisampling={0}>
            <Bloom mipmapBlur intensity={1.1} luminanceThreshold={0.95} luminanceSmoothing={0.25} radius={0.7} />
            <Vignette offset={0.3} darkness={0.7} />
            <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          </EffectComposer>
        )}
      </SceneCtx.Provider>
    </Canvas>
  )
})
