'use client';

import { hsbToCss } from '@/lib/colors';

type HSBSliderProps = {
  label: string;
  h: number;
  s: number;
  b: number;
  onChange: (values: { h: number; s: number; b: number }) => void;
};

export function HSBSlider({ label, h, s, b, onChange }: HSBSliderProps) {
  const handleH = (v: number) => onChange({ h: v, s, b });
  const handleS = (v: number) => onChange({ h, s: v, b });
  const handleB = (v: number) => onChange({ h, s, b: v });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-display font-semibold text-text-primary">{label}</span>
        <span className="font-mono text-sm text-text-secondary">
          H {h} · S {s} · B {b}
        </span>
      </div>
      <div className="space-y-3">
        <Slider label="Hue" value={h} min={0} max={360} onChange={handleH} gradient="hue" h={h} s={s} b={b} />
        <Slider label="Sat" value={s} min={0} max={100} onChange={handleS} gradient="sat" h={h} s={s} b={b} />
        <Slider label="Bri" value={b} min={0} max={100} onChange={handleB} gradient="bri" h={h} s={s} b={b} />
      </div>
    </div>
  );
}

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  gradient: 'hue' | 'sat' | 'bri';
  h: number;
  s: number;
  b: number;
};

function Slider({ label, value, min, max, onChange, gradient, h, s, b }: SliderProps) {
  const getBackground = () => {
    if (gradient === 'hue') {
      return 'linear-gradient(to right, hsl(0, 100%, 50%), hsl(60, 100%, 50%), hsl(120, 100%, 50%), hsl(180, 100%, 50%), hsl(240, 100%, 50%), hsl(300, 100%, 50%), hsl(360, 100%, 50%))';
    }
    if (gradient === 'sat') {
      return 'linear-gradient(to right, ' + hsbToCss(h, 0, b) + ', ' + hsbToCss(h, 100, b) + ')';
    }
    return 'linear-gradient(to right, #000, ' + hsbToCss(h, s, 100) + ')';
  };

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-text-secondary font-medium">{label}</span>
        <span className="font-mono text-text-primary">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-lg appearance-none"
        style={{ background: getBackground() }}
      />
    </div>
  );
}
