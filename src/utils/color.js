/** '#61DAFB' → 'rgba(97, 218, 251, 0.4)'. Accepts 3- or 6-digit hex. */
export function hexToRgba(hex = '#6366F1', alpha = 1) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
