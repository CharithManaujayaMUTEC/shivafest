// three-free helpers shared by the DOM UI and the 3D scene (keeps three.js out of the main bundle)
export const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }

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
