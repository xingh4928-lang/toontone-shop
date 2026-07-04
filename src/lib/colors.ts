export function hsbToRgb(h: number, s: number, b: number): [number, number, number] {
  const sNorm = s / 100;
  const bNorm = b / 100;
  const c = bNorm * sNorm;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = bNorm - c;
  let r = 0, g = 0, b2 = 0;
  if (h < 60) { r = c; g = x; b2 = 0; }
  else if (h < 120) { r = x; g = c; b2 = 0; }
  else if (h < 180) { r = 0; g = c; b2 = x; }
  else if (h < 240) { r = 0; g = x; b2 = c; }
  else if (h < 300) { r = x; g = 0; b2 = c; }
  else { r = c; g = 0; b2 = x; }
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b2 + m) * 255),
  ];
}

export function rgbToXyz(r: number, g: number, b: number): [number, number, number] {
  const r2 = r / 255;
  const g2 = g / 255;
  const b2 = b / 255;
  const r3 = r2 > 0.04045 ? Math.pow((r2 + 0.055) / 1.055, 2.4) : r2 / 12.92;
  const g3 = g2 > 0.04045 ? Math.pow((g2 + 0.055) / 1.055, 2.4) : g2 / 12.92;
  const b3 = b2 > 0.04045 ? Math.pow((b2 + 0.055) / 1.055, 2.4) : b2 / 12.92;
  const x = r3 * 0.4124564 + g3 * 0.3575761 + b3 * 0.1804375;
  const y = r3 * 0.2126729 + g3 * 0.7151522 + b3 * 0.0721750;
  const z = r3 * 0.0193339 + g3 * 0.1191920 + b3 * 0.9503041;
  return [x * 100, y * 100, z * 100];
}

export function xyzToLab(x: number, y: number, z: number): [number, number, number] {
  const xn = 95.047;
  const yn = 100.000;
  const zn = 108.883;
  const f = (t: number) => t > 0.008856 ? Math.pow(t, 1 / 3) : 7.787 * t + 16 / 116;
  const l = 116 * f(y / yn) - 16;
  const a = 500 * (f(x / xn) - f(y / yn));
  const b = 200 * (f(y / yn) - f(z / zn));
  return [l, a, b];
}

export function deltaE2000(lab1: [number, number, number], lab2: [number, number, number]): number {
  const [L1, a1, b1] = lab1;
  const [L2, a2, b2] = lab2;
  const C1 = Math.sqrt(a1 * a1 + b1 * b1);
  const C2 = Math.sqrt(a2 * a2 + b2 * b2);
  const Cbar = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Math.pow(Cbar, 7) / (Math.pow(Cbar, 7) + Math.pow(25, 7))));
  const a1p = a1 * (1 + G);
  const a2p = a2 * (1 + G);
  const C1p = Math.sqrt(a1p * a1p + b1 * b1);
  const C2p = Math.sqrt(a2p * a2p + b2 * b2);
  let h1p = Math.atan2(b1, a1p) * 180 / Math.PI;
  if (h1p < 0) h1p += 360;
  let h2p = Math.atan2(b2, a2p) * 180 / Math.PI;
  if (h2p < 0) h2p += 360;
  const dLp = L2 - L1;
  const dCp = C2p - C1p;
  let dhp = 0;
  if (C1p * C2p !== 0) {
    if (Math.abs(h2p - h1p) <= 180) dhp = h2p - h1p;
    else if (h2p - h1p > 180) dhp = h2p - h1p - 360;
    else dhp = h2p - h1p + 360;
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(dhp * Math.PI / 360);
  const Lbarp = (L1 + L2) / 2;
  const Cbarp = (C1p + C2p) / 2;
  let hbarp = (h1p + h2p) / 2;
  if (C1p * C2p !== 0) {
    if (Math.abs(h1p - h2p) > 180) {
      if (h1p + h2p < 360) hbarp = (h1p + h2p + 360) / 2;
      else hbarp = (h1p + h2p - 360) / 2;
    }
  }
  const T = 1 - 0.17 * Math.cos((hbarp - 30) * Math.PI / 180)
    + 0.24 * Math.cos(2 * hbarp * Math.PI / 180)
    + 0.32 * Math.cos((3 * hbarp + 6) * Math.PI / 180)
    - 0.20 * Math.cos((4 * hbarp - 63) * Math.PI / 180);
  const dTheta = 30 * Math.exp(-Math.pow((hbarp - 275) / 25, 2));
  const Rc = 2 * Math.sqrt(Math.pow(Cbarp, 7) / (Math.pow(Cbarp, 7) + Math.pow(25, 7)));
  const Sl = 1 + 0.015 * Math.pow(Lbarp - 50, 2) / Math.sqrt(20 + Math.pow(Lbarp - 50, 2));
  const Sc = 1 + 0.045 * Cbarp;
  const Sh = 1 + 0.015 * Cbarp * T;
  const Rt = -Math.sin(2 * dTheta * Math.PI / 180) * Rc;
  const dE = Math.sqrt(
    Math.pow(dLp / Sl, 2) +
    Math.pow(dCp / Sc, 2) +
    Math.pow(dHp / Sh, 2) +
    Rt * (dCp / Sc) * (dHp / Sh)
  );
  return dE;
}

export function calculateScore(
  guess: { h: number; s: number; b: number },
  target: { h: number; s: number; b: number }
): number {
  const guessRgb = hsbToRgb(guess.h, guess.s, guess.b);
  const targetRgb = hsbToRgb(target.h, target.s, target.b);
  const guessXyz = rgbToXyz(...guessRgb);
  const targetXyz = rgbToXyz(...targetRgb);
  const guessLab = xyzToLab(...guessXyz);
  const targetLab = xyzToLab(...targetXyz);
  const dE = deltaE2000(guessLab, targetLab);
  return Math.max(0, Math.round(100 - dE * 2.5));
}

export function hsbToHsl(h: number, s: number, b: number): { h: number; s: number; l: number } {
  const sNorm = s / 100;
  const bNorm = b / 100;
  const l = bNorm * (1 - sNorm / 2);
  const s2 = l === 0 || l === 1 ? 0 : (bNorm - l) / Math.min(l, 1 - l);
  return { h, s: Math.round(s2 * 100), l: Math.round(l * 100) };
}

export function hsbToCss(h: number, s: number, b: number): string {
  const hsl = hsbToHsl(h, s, b);
  return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

export function hslToCss(h: number, s: number, l: number): string {
  return `hsl(${h}, ${s}%, ${l}%)`;
}

export function scoreToColorClass(score: number): string {
  if (score >= 90) return 'bg-accent-success';
  if (score >= 70) return 'bg-accent-secondary';
  if (score >= 50) return 'bg-accent-primary';
  return 'bg-accent-error';
}
