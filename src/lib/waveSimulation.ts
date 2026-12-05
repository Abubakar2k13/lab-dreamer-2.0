export type WaveType = 'transverse' | 'longitudinal' | 'traveling' | 'standing';

export interface WaveParameters {
  type: WaveType;
  amplitude: number;
  frequency: number;
  wavelength: number;
  propagationSpeed: number;
  phase: number;
  damping: number;
  secondWave: boolean;
  secondPhase: number;
}

export const WAVE_LIMITS = {
  amplitude: { min: 0.1, max: 2, step: 0.1 },
  frequency: { min: 0.1, max: 4, step: 0.1 },
  wavelength: { min: 0.5, max: 8, step: 0.1 },
  propagationSpeed: { min: 0.5, max: 20, step: 0.1 },
  phase: { min: -Math.PI, max: Math.PI, step: Math.PI / 12 },
  damping: { min: 0, max: 0.25, step: 0.01 },
} as const;

export const DEFAULT_WAVE_PARAMETERS: WaveParameters = {
  type: 'traveling',
  amplitude: 1,
  frequency: 1,
  wavelength: 4,
  propagationSpeed: 4,
  phase: 0,
  damping: 0.02,
  secondWave: false,
  secondPhase: Math.PI,
};

export interface WaveSample { x: number; displacement: number; secondDisplacement: number; resultant: number; }

export function waveNumber(wavelength: number): number { return (2 * Math.PI) / wavelength; }
export function angularFrequency(frequency: number): number { return 2 * Math.PI * frequency; }

function component(x: number, time: number, p: WaveParameters, phase: number, amplitude = p.amplitude): number {
  const k = waveNumber(p.wavelength);
  const omega = angularFrequency(p.frequency);
  const envelope = Math.exp(-p.damping * x);
  if (p.type === 'standing') return amplitude * Math.sin(k * x + phase) * Math.cos(omega * time) * envelope;
  return amplitude * Math.sin(k * x - omega * time + phase) * envelope;
}

export function calculateWaveDisplacement(x: number, time: number, p: WaveParameters): number {
  return component(x, time, p, p.phase);
}

export function calculateSecondWaveDisplacement(x: number, time: number, p: WaveParameters): number {
  return p.secondWave ? component(x, time, p, p.secondPhase, p.amplitude * 0.8) : 0;
}

export function calculateResultantDisplacement(x: number, time: number, p: WaveParameters): number {
  return calculateWaveDisplacement(x, time, p) + calculateSecondWaveDisplacement(x, time, p);
}

export function sampleWave(p: WaveParameters, time: number, count = 120): WaveSample[] {
  return Array.from({ length: count }, (_, index) => {
    const x = (index / (count - 1)) * Math.max(8, p.wavelength * 2.5);
    return { x, displacement: calculateWaveDisplacement(x, time, p), secondDisplacement: calculateSecondWaveDisplacement(x, time, p), resultant: calculateResultantDisplacement(x, time, p) };
  });
}
