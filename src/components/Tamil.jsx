import { motion } from 'framer-motion'

/* Tamil visual language: kolam (rice-flour line art), gopuram skyline, trishul mark. */

const draw = { initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true, margin: '-60px' } }

// Trishul (trident) mark used as the logo
export function Trishul({ size = 22, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2v20M12 2l-1.6 2.6M12 2l1.6 2.6" />
      <path d="M5 4c0 4 2.4 7 7 7s7-3 7-7" />
      <path d="M5 4l-1 2M19 4l1 2" />
      <path d="M9 15h6M10 18.5c.6.6 3.4.6 4 0" />
    </svg>
  )
}

// border kolam: two woven lines looping around rows of pulli (dots)
export function KolamBorder({ color = 'var(--turmeric)', className = '' }) {
  // round, interlaced loops (sikku kolam) threaded on two smooth waves
  const W = 1200, n = 24, step = W / n, A = 13, r = step * 0.36
  const wave = (ph) => {
    // smooth crest-to-trough curve: horizontal tangents at every turn
    let d = `M0 ${(40 + A * Math.sin(ph)).toFixed(1)}`
    for (let i = 0; i < n * 2; i++) {
      const x0 = (i * step) / 2, x1 = ((i + 1) * step) / 2, k = (step / 2) * 0.36
      const y0 = 40 + A * Math.sin(i * Math.PI + ph), y1 = 40 + A * Math.sin((i + 1) * Math.PI + ph)
      d += ` C${(x0 + k).toFixed(1)} ${y0.toFixed(1)} ${(x1 - k).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
    }
    return d
  }
  const line = { stroke: color, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }
  return (
    <svg className={`kolam-border ${className}`} viewBox={`0 0 ${W} 80`} preserveAspectRatio="none" aria-hidden>
      {Array.from({ length: n }, (_, i) => (<motion.ellipse key={'l' + i} cx={i * step + step / 2} cy="40" rx={r} ry={r * 0.95} {...line} strokeWidth="1.6" opacity=".85" {...draw} transition={{ duration: 1.6, delay: 0.04 * i, ease: 'easeInOut' }} />))}
      {Array.from({ length: n }, (_, i) => (<circle key={i} cx={i * step + step / 2} cy="40" r="3" fill={color} />))}
      {Array.from({ length: n + 1 }, (_, i) => (<circle key={'e' + i} cx={i * step} cy="40" r="1.8" fill={color} opacity=".55" />))}
      <motion.path d={wave(Math.PI / 2)} {...line} strokeWidth="1.4" opacity=".6" {...draw} transition={{ duration: 2.2, ease: 'easeInOut' }} />
      <motion.path d={wave(-Math.PI / 2)} {...line} strokeWidth="1.4" opacity=".6" {...draw} transition={{ duration: 2.2, delay: 0.3, ease: 'easeInOut' }} />
    </svg>
  )
}

// rosette kolam: woven lozenges around a dot lattice (sikku-kolam feel)
export function KolamRosette({ size = 420, color = 'var(--turmeric)', className = '' }) {
  const c = 200, dots = [], loops = []
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    if (Math.abs(i) + Math.abs(j) > 3) continue
    const x = c + (i - j) * 26, y = c + (i + j) * 26
    dots.push([x, y])
    const r = 22
    loops.push(`M${x} ${y - r} Q${x + r} ${y - r} ${x + r} ${y} Q${x + r} ${y + r} ${x} ${y + r} Q${x - r} ${y + r} ${x - r} ${y} Q${x - r} ${y - r} ${x} ${y - r}Z`)
  }
  const petals = Array.from({ length: 16 }, (_, k) => {
    const a = (k / 16) * Math.PI * 2, r0 = 128, r1 = 186, w = 0.17
    const p = (r, t) => `${(c + Math.cos(t) * r).toFixed(1)} ${(c + Math.sin(t) * r).toFixed(1)}`
    return `M${p(r0, a)} Q${p(r1 * 0.92, a - w)} ${p(r1, a)} Q${p(r1 * 0.92, a + w)} ${p(r0, a)}`
  })
  return (
    <svg className={`kolam-rosette ${className}`} width={size} height={size} viewBox="0 0 400 400" fill="none" stroke={color} strokeLinecap="round" aria-hidden>
      {loops.map((d, i) => (<motion.path key={i} d={d} strokeWidth="2" {...draw} transition={{ duration: 1.4, delay: i * 0.03 }} />))}
      {petals.map((d, i) => (<motion.path key={'p' + i} d={d} strokeWidth="2" {...draw} transition={{ duration: 1.2, delay: 0.8 + i * 0.04 }} />))}
      <circle cx={c} cy={c} r="120" strokeWidth="1.5" opacity=".6" /><circle cx={c} cy={c} r="194" strokeWidth="1.5" strokeDasharray="1 9" />
      {dots.map(([x, y], i) => (<circle key={'d' + i} cx={x} cy={y} r="3" fill={color} stroke="none" />))}
    </svg>
  )
}

// a Dravidian gopuram: stepped tiers, niches, barrel-vault shala and kalasam finials
function gopuram(x, base, w, h, tiers) {
  let d = '', y = base
  const th = (h * 0.78) / tiers
  for (let k = 0; k < tiers; k++) {
    const ww = w * (1 - (k / tiers) * 0.62), l = x - ww / 2, r = x + ww / 2, cap = th * 0.22
    d += `M${l} ${y} L${l} ${y - th + cap} L${l - 4} ${y - th + cap} L${l - 4} ${y - th} L${r + 4} ${y - th} L${r + 4} ${y - th + cap} L${r} ${y - th + cap} L${r} ${y} Z `
    y -= th
  }
  const sw = w * 0.36, sh = h * 0.16, l = x - sw / 2
  d += `M${l} ${y} Q${l} ${y - sh} ${x} ${y - sh} Q${x + sw / 2} ${y - sh} ${x + sw / 2} ${y} Z `
  for (let k = -2; k <= 2; k++) { const kx = x + k * (sw / 5), ky = y - sh + Math.abs(k) * sh * 0.18; d += `M${kx - 3} ${ky} L${kx} ${ky - 12} L${kx + 3} ${ky} Z ` }
  return d
}
export function GopuramSkyline({ color = '#000', className = '' }) {
  const towers = [[120, 140, 210, 6], [330, 90, 140, 5], [560, 210, 330, 9], [800, 100, 160, 5], [1030, 150, 230, 7]]
  return (
    <svg className={`gopurams ${className}`} viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <path d={towers.map(([x, w, h, t]) => gopuram(x, 340, w, h, t)).join(' ')} fill={color} />
      <rect x="0" y="330" width="1200" height="10" fill={color} />
    </svg>
  )
}
