import * as THREE from 'three'
import { createContext, useContext } from 'react'

export const SceneCtx = createContext(null)
export const useShared = () => useContext(SceneCtx)

export function rng(seed = 1) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
export const lerp = THREE.MathUtils.lerp

let _glow
export function glowTexture() {
  if (_glow) return _glow
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d')
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.55)')
  r.addColorStop(0.6, 'rgba(255,255,255,.12)'); r.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = r; g.fillRect(0, 0, 128, 128)
  _glow = new THREE.CanvasTexture(c)
  return _glow
}

// which zones are "alive" at a given hour (21 = 9 PM ... 30 = 6 AM)
export function activity(h) {
  return {
    gate: h < 23 ? 1 : 0.35,
    puja: h < 25 ? 1 : 0.18,
    crowd: h < 23 ? 0.45 : 1,
    main: h >= 25 && h < 29 ? 1 : 0.12,
    dance: h >= 25 && h < 29 ? 1 : 0.15,
    food: 0.7,
    vip: h >= 25 && h < 29 ? 1 : 0.4,
    sunrise: h >= 29 ? 1 : 0.1,
  }
}

export function fmtHour(h) {
  const total = Math.round(h * 60)
  let hh = Math.floor(total / 60) % 24
  const mm = total % 60
  const ap = hh >= 12 ? 'PM' : 'AM'
  hh = hh % 12 || 12
  return `${hh}:${String(mm).padStart(2, '0')} ${ap}`
}
