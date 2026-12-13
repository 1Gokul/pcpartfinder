type Rgb = { r: number; g: number; b: number };

function parseHex(hex: string): Rgb | null {
  const value = hex.trim().replace("#", "");
  if (!/^[\da-fA-F]{6}$/.test(value)) {
    return null;
  }

  return {
    r: Number.parseInt(value.slice(0, 2), 16) / 255,
    g: Number.parseInt(value.slice(2, 4), 16) / 255,
    b: Number.parseInt(value.slice(4, 6), 16) / 255,
  };
}

function toLinear(channel: number) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

/**
 * Converts a `#rrggbb` hex colour to an `oklch()` string.
 * Returns `null` when the value is not a solid hex colour (e.g. `transparent`).
 */
export function hexToOklch(hex: string): string | null {
  const rgb = parseHex(hex);
  if (!rgb) {
    return null;
  }

  const r = toLinear(rgb.r);
  const g = toLinear(rgb.g);
  const b = toLinear(rgb.b);

  // Linear sRGB -> LMS
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const lRoot = Math.cbrt(l);
  const mRoot = Math.cbrt(m);
  const sRoot = Math.cbrt(s);

  // LMS -> OKLab
  const lightness = 0.2104542553 * lRoot + 0.793617785 * mRoot - 0.0040720468 * sRoot;
  const a = 1.9779984951 * lRoot - 2.428592205 * mRoot + 0.4505937099 * sRoot;
  const bLab = 0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.808675766 * sRoot;

  const chroma = Math.sqrt(a * a + bLab * bLab);
  let hue = (Math.atan2(bLab, a) * 180) / Math.PI;
  if (hue < 0) {
    hue += 360;
  }

  const round = (value: number, digits: number) => Number(value.toFixed(digits));

  return `oklch(${round(lightness, 3)} ${round(chroma, 3)} ${round(hue, 1)})`;
}

/**
 * Picks a readable text colour (near-black or near-white) for a given
 * background hex colour based on its relative luminance.
 */
export function contrastingText(hex: string, fallback: string): string {
  const rgb = parseHex(hex);
  if (!rgb) {
    return fallback;
  }

  const luminance = 0.2126 * toLinear(rgb.r) + 0.7152 * toLinear(rgb.g) + 0.0722 * toLinear(rgb.b);

  return luminance > 0.179 ? "#031108" : "#EEFCF3";
}
