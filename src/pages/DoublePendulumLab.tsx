import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowLeft, Gauge, Info, Pause, Play, RotateCcw, Scale, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Line, LineChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, type ChartConfig } from '@/components/ui/chart';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import {
  calculateDoublePendulumEnergy,
  createInitialDoublePendulumState,
  DEFAULT_DOUBLE_PENDULUM_PARAMETERS,
  DOUBLE_PENDULUM_LIMITS,
  getDoublePendulumPositions,
  simulateDoublePendulum,
  stepDoublePendulum,
  type DoublePendulumParameters,
  type DoublePendulumState,
} from '@/lib/doublePendulumSimulation';

const chartConfig: ChartConfig = { divergence: { label: 'Divergence', color: 'hsl(var(--primary))' } };
const degrees = (radians: number) => (radians * 180) / Math.PI;
const radians = (degreesValue: number) => (degreesValue * Math.PI) / 180;
const format = (value: number, digits = 2) => Number.isFinite(value) ? value.toFixed(digits) : '—';

function Control({ label, value, min, max, step, unit, onChange }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (value: number) => void }) {
  return <div className="space-y-2"><div className="flex justify-between gap-3"><Label>{label}</Label><span className="font-mono text-sm text-primary">{format(value, step < 1 ? 1 : 0)} {unit}</span></div><Slider value={[value]} min={min} max={max} step={step} onValueChange={([next]) => onChange(next)} aria-label={label} /></div>;
}

function Metric({ label, value, unit }: { label: string; value: string; unit: string }) {
  return <div className="rounded-lg border border-border bg-muted/20 p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 font-mono text-lg font-semibold">{value}<span className="ml-1 text-xs font-normal text-muted-foreground">{unit}</span></p></div>;
}

export default function DoublePendulumLab() {
  const [parameters, setParameters] = useState(DEFAULT_DOUBLE_PENDULUM_PARAMETERS);
  const [state, setState] = useState<DoublePendulumState>(() => createInitialDoublePendulumState(DEFAULT_DOUBLE_PENDULUM_PARAMETERS));
  const [running, setRunning] = useState(false);
  const [trailEnabled, setTrailEnabled] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const stateRef = useRef(state);
  const parameterRef = useRef(parameters);
  const frameRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { parameterRef.current = parameters; }, [parameters]);

  const comparisonParameters = useMemo(() => ({ ...parameters, upperAngle: parameters.upperAngle + radians(0.5) }), [parameters]);
  const comparisonTrajectory = useMemo(() => simulateDoublePendulum(comparisonParameters, 18, 0.02), [comparisonParameters]);
  const baseTrajectory = useMemo(() => simulateDoublePendulum(parameters, 18, 0.02), [parameters]);
  const energy = useMemo(() => calculateDoublePendulumEnergy(state, parameters), [state, parameters]);
  const positions = useMemo(() => getDoublePendulumPositions(state, parameters), [state, parameters]);
  const divergenceData = useMemo(() => baseTrajectory.filter((_, index) => index % 30 === 0).map((sample, index) => {
    const comparison = comparisonTrajectory[index * 30] ?? comparisonTrajectory[comparisonTrajectory.length - 1];
    return { time: sample.time, divergence: Math.hypot(sample.upperAngle - comparison.upperAngle, sample.lowerAngle - comparison.lowerAngle) };
  }), [baseTrajectory, comparisonTrajectory]);

  const reset = (nextParameters = parameterRef.current) => {
    const initial = createInitialDoublePendulumState(nextParameters);
    parameterRef.current = nextParameters;
    stateRef.current = initial;
    setParameters(nextParameters);
    setState(initial);
    setTrail([]);
    setRunning(false);
  };

  useEffect(() => {
    if (!running) {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      lastFrameRef.current = null;
      return;
    }
    const animate = (timestamp: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = timestamp;
      const dt = Math.min((timestamp - lastFrameRef.current) / 1000, 0.04) * speed;
      lastFrameRef.current = timestamp;
      const next = stepDoublePendulum(stateRef.current, parameterRef.current, dt);
      stateRef.current = next;
      setState(next);
      if (trailEnabled) {
        const nextPosition = getDoublePendulumPositions(next, parameterRef.current).lower;
        setTrail((current) => [...current, nextPosition].slice(-260));
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => { if (frameRef.current !== null) cancelAnimationFrame(frameRef.current); frameRef.current = null; lastFrameRef.current = null; };
  }, [running, speed, trailEnabled]);

  const setParameter = <K extends keyof DoublePendulumParameters>(key: K, value: DoublePendulumParameters[K]) => reset({ ...parameterRef.current, [key]: value });
  const scale = 68;
  const pivot = { x: 220, y: 44 };
  const upper = { x: pivot.x + positions.upper.x * scale, y: pivot.y - positions.upper.y * scale };
  const lower = { x: pivot.x + positions.lower.x * scale, y: pivot.y - positions.lower.y * scale };
  const trailPath = trail.map((point, index) => `${index === 0 ? 'M' : 'L'} ${pivot.x + point.x * scale},${pivot.y - point.y * scale}`).join(' ');

  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10"><div className="mx-auto max-w-7xl"><Link to="/simulations" className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Simulation Hub</Link><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><Activity className="h-4 w-4" /> Interactive simulations</div><div className="mt-2 flex items-start justify-between gap-4"><div><h1 className="text-2xl font-semibold sm:text-3xl">Double Pendulum Lab</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">Explore coupled nonlinear motion and watch tiny changes in initial conditions grow into chaotic divergence.</p></div><Badge variant="outline" className="hidden shrink-0 sm:inline-flex">Physics</Badge></div></div></header>
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:px-10 lg:py-8">
      <div className="space-y-6"><Card className="overflow-hidden"><CardHeader className="border-b border-border bg-muted/20"><div className="flex items-center justify-between gap-3"><div><CardTitle className="flex items-center gap-2"><Waves className="h-5 w-5 text-primary" /> Coupled motion</CardTitle><p className="mt-1 text-sm text-muted-foreground">RK4 integration of the full nonlinear double-pendulum equations</p></div><Badge variant={running ? 'default' : 'secondary'}>{running ? 'Running' : 'Paused'}</Badge></div></CardHeader><CardContent className="space-y-5 p-4 sm:p-6"><div className="rounded-lg border border-border bg-muted/20 p-2 sm:p-4"><svg viewBox="0 0 440 330" className="h-auto w-full" role="img" aria-label="Animated double pendulum"><line x1="50" y1="285" x2="390" y2="285" className="stroke-border" /><path d={trailPath} fill="none" className="stroke-primary/35" strokeWidth="2" />{trailEnabled && trail.length > 1 && <circle cx={lower.x} cy={lower.y} r="4" className="fill-primary/60" />}<line x1={pivot.x} y1={pivot.y} x2={upper.x} y2={upper.y} className="stroke-foreground" strokeWidth="4" strokeLinecap="round" /><line x1={upper.x} y1={upper.y} x2={lower.x} y2={lower.y} className="stroke-primary" strokeWidth="4" strokeLinecap="round" /><circle cx={pivot.x} cy={pivot.y} r="7" className="fill-foreground" /><circle cx={upper.x} cy={upper.y} r="13" className="fill-primary stroke-background" strokeWidth="3" /><circle cx={lower.x} cy={lower.y} r="15" className="fill-primary/80 stroke-background" strokeWidth="3" /><text x="220" y="315" textAnchor="middle" className="fill-muted-foreground text-[11px]">trail of lower mass</text></svg></div><div className="flex flex-wrap justify-center gap-2"><Button onClick={() => setRunning((value) => !value)} className="min-w-28 gap-2">{running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{running ? 'Pause' : 'Start'}</Button><Button variant="outline" onClick={() => reset()} className="gap-2"><RotateCcw className="h-4 w-4" /> Reset</Button><Button variant={trailEnabled ? 'secondary' : 'outline'} onClick={() => setTrailEnabled((value) => !value)}>Trail {trailEnabled ? 'on' : 'off'}</Button></div></CardContent></Card>
        <Card><CardHeader><CardTitle>Sensitivity to initial conditions</CardTitle><p className="text-sm text-muted-foreground">The comparison starts only 0.5° away from the current upper angle.</p></CardHeader><CardContent><ChartContainer config={chartConfig} className="h-64 w-full aspect-auto"><LineChart data={divergenceData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}><CartesianGrid vertical={false} strokeDasharray="3 3" /><XAxis dataKey="time" tickFormatter={(value) => `${Number(value).toFixed(0)}s`} /><YAxis tickFormatter={(value) => `${Number(value).toFixed(1)} rad`} width={50} /><Tooltip formatter={(value) => [`${Number(value).toFixed(3)} rad`, 'Divergence']} labelFormatter={(value) => `Time: ${Number(value).toFixed(2)} s`} /><Line dataKey="divergence" type="monotone" stroke="var(--color-divergence)" dot={false} isAnimationActive={false} /></LineChart></ChartContainer></CardContent></Card></div>
      <div className="space-y-6"><Card><CardHeader><CardTitle>System controls</CardTitle></CardHeader><CardContent className="space-y-5"><Control label="Upper arm length" value={parameters.upperLength} min={DOUBLE_PENDULUM_LIMITS.upperLength.min} max={DOUBLE_PENDULUM_LIMITS.upperLength.max} step={DOUBLE_PENDULUM_LIMITS.upperLength.step} unit="m" onChange={(value) => setParameter('upperLength', value)} /><Control label="Lower arm length" value={parameters.lowerLength} min={DOUBLE_PENDULUM_LIMITS.lowerLength.min} max={DOUBLE_PENDULUM_LIMITS.lowerLength.max} step={DOUBLE_PENDULUM_LIMITS.lowerLength.step} unit="m" onChange={(value) => setParameter('lowerLength', value)} /><Control label="Upper mass" value={parameters.upperMass} min={DOUBLE_PENDULUM_LIMITS.upperMass.min} max={DOUBLE_PENDULUM_LIMITS.upperMass.max} step={DOUBLE_PENDULUM_LIMITS.upperMass.step} unit="kg" onChange={(value) => setParameter('upperMass', value)} /><Control label="Lower mass" value={parameters.lowerMass} min={DOUBLE_PENDULUM_LIMITS.lowerMass.min} max={DOUBLE_PENDULUM_LIMITS.lowerMass.max} step={DOUBLE_PENDULUM_LIMITS.lowerMass.step} unit="kg" onChange={(value) => setParameter('lowerMass', value)} /><Control label="Upper angle" value={degrees(parameters.upperAngle)} min={-162} max={162} step={1} unit="°" onChange={(value) => setParameter('upperAngle', radians(value))} /><Control label="Lower angle" value={degrees(parameters.lowerAngle)} min={-162} max={162} step={1} unit="°" onChange={(value) => setParameter('lowerAngle', radians(value))} /><Control label="Gravity" value={parameters.gravity} min={DOUBLE_PENDULUM_LIMITS.gravity.min} max={DOUBLE_PENDULUM_LIMITS.gravity.max} step={DOUBLE_PENDULUM_LIMITS.gravity.step} unit="m/s²" onChange={(value) => setParameter('gravity', value)} /><Control label="Animation speed" value={speed} min={0.25} max={3} step={0.25} unit="×" onChange={setSpeed} /></CardContent></Card><Card><CardHeader><CardTitle>Measurements</CardTitle></CardHeader><CardContent className="grid grid-cols-2 gap-3"><Metric label="Time" value={format(state.time)} unit="s" /><Metric label="Upper angle" value={format(degrees(state.upperAngle), 1)} unit="°" /><Metric label="Lower angle" value={format(degrees(state.lowerAngle), 1)} unit="°" /><Metric label="Upper velocity" value={format(state.upperVelocity)} unit="rad/s" /><Metric label="Lower velocity" value={format(state.lowerVelocity)} unit="rad/s" /><Metric label="Energy" value={format(energy)} unit="J" /></CardContent></Card><Card><CardHeader><CardTitle className="flex items-center gap-2"><Scale className="h-5 w-5 text-primary" /> Why it becomes chaotic</CardTitle></CardHeader><CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground"><p>A simple pendulum has one angular coordinate. A double pendulum has two coordinates that exchange energy through the coupled equations, so the lower mass can change the motion of the upper mass.</p><p>The total mechanical energy should remain nearly constant while the motion becomes visually unpredictable. Two starts separated by only 0.5° eventually diverge, which is a practical demonstration of sensitivity to initial conditions.</p><Separator /><p className="font-mono text-xs text-foreground">E = T + V<br />θ₁, θ₂ are coupled nonlinear coordinates</p></CardContent></Card><Card><CardHeader><CardTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary" /> Numerical note</CardTitle></CardHeader><CardContent className="text-sm leading-relaxed text-muted-foreground">The engine uses a fourth-order Runge–Kutta step with a small timestep. Pause, reset, and unmount cleanup cancel the animation frame so the simulation does not continue in the background.</CardContent></Card></div>
    </main>
  </div>;
}
