// Picks a render tier once per visit. 'low' = phones, tablets, weak GPUs and reduced-motion users.
let tier
export function getTier() {
  if (tier) return tier
  if (typeof window === 'undefined') return (tier = 'high')
  const q = new URLSearchParams(location.search).get('quality')
  if (q === 'low' || q === 'high') return (tier = q)
  const coarse = matchMedia('(pointer: coarse)').matches
  const small = innerWidth < 900
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  return (tier = coarse || small || weak || calm ? 'low' : 'high')
}
export const isLow = () => getTier() === 'low'
