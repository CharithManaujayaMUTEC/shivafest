// Festival theme music.
// 1. If /audio/theme.mp3 (or .ogg/.m4a) exists in /public/audio, that real track plays.
// 2. Otherwise an original generated groove plays: Tamil kuthu/parai style drums, 808 bass and a
//    Bhairav-scale synth lead. Replace it with a licensed track any time by dropping a file in.

let ctx, master, timer, step = 0, nextT = 0, file = null, playing = false

const BPM = 102, SPB = 60 / BPM / 4 // 16th note
const ROOT = 146.83 // D3
const SCALE = [0, 1, 4, 5, 7, 8, 11, 12, 13, 16] // Bhairav
const f = (semi, oct = 1) => ROOT * oct * 2 ** (semi / 12)

// lead motif: 2 bars, [step, scaleIndex, length in steps]
const LEAD = [[0, 4, 2], [3, 6, 1], [4, 7, 3], [8, 5, 2], [11, 4, 1], [12, 3, 2], [14, 2, 2],
  [16, 4, 2], [19, 6, 1], [20, 8, 3], [24, 7, 2], [27, 5, 1], [28, 4, 2], [30, 1, 1], [31, 0, 1]]
const BASS = { 0: 0, 3: 0, 6: 1, 10: 0, 12: 7, 14: 5 }
const KICK = [0, 6, 10], SNARE = [4, 12], ROLL = [7, 9, 14, 15]

let noiseBuf
const noise = () => noiseBuf || (noiseBuf = (() => { const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b })())

function env(g, t, a, peak, dur) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + dur) }

function kick(t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18); env(g, t, 0.003, 0.95, 0.34); o.connect(g).connect(master); o.start(t); o.stop(t + 0.4) }
function hit(t, freq, peak, dur, tone) {
  const n = ctx.createBufferSource(); n.buffer = noise(); const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 0.9
  const g = ctx.createGain(); env(g, t, 0.002, peak, dur); n.connect(bp).connect(g).connect(master); n.start(t, Math.random()); n.stop(t + dur + 0.05)
  if (tone) { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(tone, t); o.frequency.exponentialRampToValueAtTime(tone * 0.7, t + dur); env(og, t, 0.002, peak * 0.6, dur); o.connect(og).connect(master); o.start(t); o.stop(t + dur + 0.05) }
}
function hat(t, accent) { const n = ctx.createBufferSource(); n.buffer = noise(); const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000; const g = ctx.createGain(); env(g, t, 0.001, accent ? 0.22 : 0.1, 0.05); n.connect(hp).connect(g).connect(master); n.start(t, Math.random()); n.stop(t + 0.08) }
function bass(t, semi) { const o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = f(semi, 0.5); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(160, t + 0.25); env(g, t, 0.005, 0.5, 0.3); o.connect(lp).connect(g).connect(master); o.start(t); o.stop(t + 0.35) }
function lead(t, semi, len) {
  const d = SPB * len * 0.95, o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain()
  o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = f(semi, 2); o2.frequency.value = f(semi, 2) * 1.004
  lfo.frequency.value = 5.5; lg.gain.value = 6; lfo.connect(lg); lg.connect(o.detune); lg.connect(o2.detune)
  lp.type = 'lowpass'; lp.frequency.value = 2600; env(g, t, 0.01, 0.1, d + 0.1)
  o.connect(lp); o2.connect(lp); lp.connect(g).connect(delay).connect(master); g.connect(master)
  ;[o, o2, lfo].forEach((x) => { x.start(t); x.stop(t + d + 0.15) })
}

let delay
function schedule() {
  while (nextT < ctx.currentTime + 0.25) {
    const s = step % 32, b = s % 16, t = nextT
    if (KICK.includes(b)) kick(t)
    if (SNARE.includes(b)) hit(t, 1900, 0.5, 0.2, 190)
    if (ROLL.includes(b) && step % 32 >= 16) hit(t, 2600, 0.22, 0.09, 280)
    if (b % 2 === 0) hat(t, b % 4 === 0)
    if (BASS[b] !== undefined) bass(t, BASS[b])
    for (const [st, idx, len] of LEAD) if (st === s) lead(t, SCALE[idx], len)
    nextT += SPB; step++
  }
}

async function findFile() {
  for (const ext of ['mp3', 'ogg', 'm4a']) {
    try { const r = await fetch(`/audio/theme.${ext}`, { method: 'HEAD' }); if (r.ok && (r.headers.get('content-type') || '').startsWith('audio')) return `/audio/theme.${ext}` } catch { /* ignore */ }
  }
  return null
}

export async function startMusic() {
  if (playing) return; playing = true
  const url = await findFile()
  if (url) { file = new Audio(url); file.loop = true; file.volume = 0; await file.play().catch(() => {}); fade(file, 0.8); return }
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    master = ctx.createGain(); master.gain.value = 0
    const comp = ctx.createDynamicsCompressor(); master.connect(comp).connect(ctx.destination)
    delay = ctx.createDelay(); delay.delayTime.value = SPB * 3; const fb = ctx.createGain(); fb.gain.value = 0.32; delay.connect(fb).connect(delay)
  }
  await ctx.resume(); step = 0; nextT = ctx.currentTime + 0.1
  master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0.7, ctx.currentTime + 1.5)
  timer = setInterval(schedule, 60)
}

function fade(a, to) { const i = setInterval(() => { a.volume = Math.min(to, Math.max(0, a.volume + (to > a.volume ? 0.05 : -0.05))); if (Math.abs(a.volume - to) < 0.05) { a.volume = to; clearInterval(i); if (to === 0) a.pause() } }, 60) }

export function stopMusic() {
  if (!playing) return; playing = false
  if (file) { fade(file, 0); file = null; return }
  clearInterval(timer)
  if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.2); setTimeout(() => { if (!playing) ctx.suspend() }, 900) }
}
