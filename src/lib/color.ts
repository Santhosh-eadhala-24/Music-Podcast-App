export const FALLBACK_COLOR = "64, 64, 64";

/** Average color of an image, weighted toward vivid pixels and ignoring near-black and near-white. */
export function dominantColor(data: Uint8ClampedArray): string {
  let r = 0;
  let g = 0;
  let b = 0;
  let weight = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const max = Math.max(data[i], data[i + 1], data[i + 2]);
    const min = Math.min(data[i], data[i + 1], data[i + 2]);
    const light = max / 255;
    if (light < 0.15 || light > 0.95) continue;
    const saturation = max === 0 ? 0 : (max - min) / max;
    const w = saturation * saturation + 0.02;
    r += data[i] * w;
    g += data[i + 1] * w;
    b += data[i + 2] * w;
    weight += w;
  }
  if (weight === 0) return FALLBACK_COLOR;
  return `${Math.round(r / weight)}, ${Math.round(g / weight)}, ${Math.round(b / weight)}`;
}

/** Mixes an "r, g, b" color with white, so it stays visible on dark backgrounds. */
export function lighten(color: string, amount: number): string {
  return color
    .split(",")
    .map((part) => Math.round(Number(part) + (255 - Number(part)) * amount))
    .join(", ");
}