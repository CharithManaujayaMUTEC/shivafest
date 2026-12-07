// Picks a render tier once per visit.
// 'high' only for desktops with a real GPU; phones, tablets, integrated / software GPUs,
// low-memory machines and reduced-motion users get 'low'. Override with ?quality=low|high.
let tier
function gpuName() {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    if (!gl) return 'none'
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).toLowerCase()
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return name
  } catch { return 'none' }
}
export function getTier() {
  if (tier) return tier
  if (typeof window === 'undefined') return (tier = 'high')
  const q = new URLSearchParams(location.search).get('quality')
  if (q === 'low' || q === 'high') return (tier = q)
  const coarse = matchMedia('(pointer: coarse)').matches
  const small = innerWidth < 900
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (coarse || small || weak || calm) return (tier = 'low')
  const g = gpuName()
  // integrated / software / unknown GPUs lag with reflections, shadows and bloom
  const soft = /swiftshader|llvmpipe|software|basic render|none/.test(g)
  const integrated = /intel|uhd|iris|hd graphics|mali|adreno|powervr|vega [0-9] |radeon\(tm\) graphics|radeon graphics/.test(g)
  const strong = /nvidia|geforce|rtx|gtx|quadro|radeon rx|radeon pro|apple m[1-9]|apple gpu/.test(g)
  return (tier = soft || (integrated && !strong) ? 'low' : 'high')
}
export const isLow = () => getTier() === 'low'
