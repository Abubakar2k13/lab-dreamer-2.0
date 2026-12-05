import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Gauge, Info, Pause, Play, RotateCcw, Waves } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ReferenceLine, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, type ChartConfig } from '@/components/ui/chart';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { angularFrequency, dampedAngularFrequency, period, springSamples, springState, type SpringParameters, type SpringState } from '@/lib/springSimulation';

const DEFAULT_PARAMETERS: SpringParameters = { mass: 1, stiffness: 12, amplitude: 0.45, damping: 0.18 };
const chartConfig: ChartConfig = { displacement: { label: 'Displacement', color: 'hsl(var(--primary))' } };

const format = (value: number, digits = 2) => Number.isFinite(value) ? value.toFixed(digits) : '—';

export default function SpringLab() {
  const [parameters, setParameters] = useState(DEFAULT_PARAMETERS);
  const [state, setState] = useState<SpringState>(() => springState(DEFAULT_PARAMETERS, 0));
  const [samples, setSamples] = useState<SpringState[]>(() => springSamples(DEFAULT_PARAMETERS, 8, 80));
  const [isRunning, setIsRunning] = useState(false);
  const stateRef = useRef(state);
  const parametersRef = useRef(parameters);
  const animationRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => { parametersRef.current = parameters; }, [parameters]);
  useEffect(() => { stateRef.current = state; }, [state]);

  const reset = (nextParameters = parametersRef.current) => {
    const initial = springState(nextParameters, 0);
    parametersRef.current = nextParameters;
    stateRef.current = initial;
    setParameters(nextParameters);
    setState(initial);
    setSamples(springSamples(nextParameters, 8, 80));
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning) {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
      lastFrameRef.current = null;
      return;
    }
    const animate = (timestamp: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = timestamp;
      const delta = Math.min((timestamp - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = timestamp;
      const nextTime = stateRef.current.time + delta;
      const next = springState(parametersRef.current, nextTime);
      stateRef.current = next;
      setState(next);
      setSamples((current) => [...current, next].slice(-180));
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current !== null) cancelAnimationFrame(animationRef.current); animationRef.current = null; lastFrameRef.current = null; };
  }, [isRunning]);

  const omega = angularFrequency(parameters);
  const dampedOmega = dampedAngularFrequency(parameters);
  const theoreticalPeriod = period(parameters);
  const springX = 205 + state.displacement * 170;
  const springPath = Array.from({ length: 12 }, (_, index) => {
    const x = 45 + index * ((springX - 45) / 11);
    const y = 68 + (index === 0 || index === 11 ? 0 : (index % 2 ? -9 : 9));
    return `${x},${y}`;
  }).join(' ');
  const explanation = parameters.damping === 0
    ? 'With no damping, the ideal spring conserves mechanical energy and oscillates indefinitely.'
    : `The spring pulls the mass toward equilibrium. Damping removes energy from each cycle, so the ${format(Math.abs(state.displacement) * 100, 1)} cm displacement envelope gradually shrinks.`;
  const update = (key: keyof SpringParameters, value: number) => reset({ ...parametersRef.current, [key]: value });

  const controls = [
    { key: 'mass' as const, label: 'Mass', min: 0.2, max: 3, step: 0.1, unit: 'kg' },
    { key: 'stiffness' as const, label: 'Spring constant', min: 2, max: 30, step: 1, unit: 'N/m' },
    { key: 'amplitude' as const, label: 'Initial displacement', min: 0.1, max: 0.8, step: 0.01, unit: 'm' },
    { key: 'damping' as const, label: 'Damping', min: 0, max: 1.2, step: 0.01, unit: 'N·s/m' },
  ];

  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-4"><div><div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><Activity className="h-4 w-4" /> Interactive simulations</div><h1 className="text-2xl font-semibold sm:text-3xl">Spring Lab</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">Investigate simple harmonic motion by changing mass, stiffness, displacement, and damping.</p></div><Badge variant="outline" className="hidden shrink-0 sm:inline-flex">Physics</Badge></div>
    </header>
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)] lg:px-10 lg:py-8">
      <div className="space-y-6">
        <Card className="overflow-hidden"><CardHeader className="border-b border-border bg-muted/20"><div className="flex flex-wrap items-center justify-between gap-3"><div><CardTitle className="flex items-center gap-2"><Gauge className="h-5 w-5 text-primary" /> Live spring oscillator</CardTitle><p className="mt-1 text-sm text-muted-foreground">Calculated from x(t) = A e<sup>−bt/2m</sup> cos(ω<tspan>ᵈ</tspan>t)</p></div><Badge variant={isRunning ? 'default' : 'secondary'}>{isRunning ? 'Running' : 'Paused'}</Badge></div></CardHeader><CardContent className="space-y-5 p-4 sm:p-6"><div className="rounded-lg border border-border bg-muted/20 p-2 sm:p-4"><svg viewBox="0 0 410 150" className="h-auto w-full" role="img" aria-label="Animated spring and mass"><line x1="25" y1="68" x2="385" y2="68" className="stroke-border" strokeWidth="2" /><line x1="205" y1="30" x2="205" y2="115" className="stroke-muted-foreground/40" strokeDasharray="4 4" /><polyline points={springPath} fill="none" className="stroke-primary" strokeWidth="3" strokeLinejoin="round" /><rect x={springX - 18} y="48" width="36" height="40" rx="6" className="fill-primary stroke-background" strokeWidth="3" /><text x="205" y="135" textAnchor="middle" className="fill-muted-foreground text-[11px]">equilibrium</text></svg></div><div className="flex flex-wrap items-center justify-center gap-2"><Button onClick={() => setIsRunning((running) => !running)} className="min-w-28 gap-2">{isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{isRunning ? 'Pause' : 'Play'}</Button><Button variant="outline" onClick={() => reset()} className="gap-2"><RotateCcw className="h-4 w-4" /> Reset</Button></div></CardContent></Card>
        <Card><CardHeader><CardTitle>Displacement graph</CardTitle><p className="text-sm text-muted-foreground">Live position of the mass from equilibrium</p></CardHeader><CardContent><ChartContainer config={chartConfig} className="h-64 w-full aspect-auto"><LineChart data={samples} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}><CartesianGrid vertical={false} strokeDasharray="3 3" /><XAxis dataKey="time" tickFormatter={(value) => `${Number(value).toFixed(1)}s`} minTickGap={28} /><YAxis tickFormatter={(value) => `${Number(value).toFixed(1)}m`} width={44} domain={['auto', 'auto']} /><ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="4 4" /><Tooltip labelFormatter={(value) => `Time: ${Number(value).toFixed(2)} s`} formatter={(value) => [`${Number(value).toFixed(3)} m`, 'Displacement']} /><Line type="monotone" dataKey="displacement" stroke="var(--color-displacement)" strokeWidth={2} dot={false} isAnimationActive={false} /></LineChart></ChartContainer></CardContent></Card>
      </div>
      <div className="space-y-6"><Card><CardHeader><CardTitle className="flex items-center gap-2"><Waves className="h-5 w-5 text-primary" /> Experiment controls</CardTitle></CardHeader><CardContent className="space-y-5">{controls.map((control) => <div key={control.key} className="space-y-2"><div className="flex items-center justify-between gap-3"><Label>{control.label}</Label><span className="font-mono text-sm text-primary">{format(parameters[control.key], control.step < 0.1 ? 2 : 1)} {control.unit}</span></div><Slider value={[parameters[control.key]]} min={control.min} max={control.max} step={control.step} onValueChange={([value]) => update(control.key, value)} /></div>)}</CardContent></Card>
        <Card><CardHeader><CardTitle>Measurements</CardTitle></CardHeader><CardContent className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-muted-foreground">Elapsed time</p><p className="mt-1 text-lg font-semibold">{format(state.time, 2)} s</p></div><div><p className="text-muted-foreground">Displacement</p><p className="mt-1 text-lg font-semibold">{format(state.displacement, 3)} m</p></div><div><p className="text-muted-foreground">Period</p><p className="mt-1 text-lg font-semibold">{format(theoreticalPeriod, 2)} s</p></div><div><p className="text-muted-foreground">Total energy</p><p className="mt-1 text-lg font-semibold">{format(state.totalEnergy, 3)} J</p></div><div><p className="text-muted-foreground">Frequency</p><p className="mt-1 text-lg font-semibold">{format(dampedOmega / (2 * Math.PI), 2)} Hz</p></div><div><p className="text-muted-foreground">Angular frequency</p><p className="mt-1 text-lg font-semibold">{format(omega, 2)} rad/s</p></div></CardContent></Card>
        <Card><CardHeader><CardTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary" /> What is happening?</CardTitle></CardHeader><CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground"><p>{explanation}</p><p>The natural angular frequency is √(k/m): increasing stiffness makes the system faster, while increasing mass makes it slower. Compare the graph and energy readout as you change one variable at a time.</p></CardContent></Card>
      </div>
    </main>
  </div>;
}
