import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowLeft, Gauge, Info, Pause, Play, RotateCcw, Target, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, type ChartConfig } from '@/components/ui/chart';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import {
  calculateIdealRange,
  calculateProjectileSummary,
  createInitialProjectileState,
  DEFAULT_PROJECTILE_PARAMETERS,
  PROJECTILE_LIMITS,
  stepProjectile,
  type ProjectileParameters,
  type ProjectileState,
} from '@/lib/projectileSimulation';

const chartConfig: ChartConfig = {
  height: { label: 'Height', color: 'hsl(var(--primary))' },
  distance: { label: 'Distance', color: 'hsl(var(--chart-2))' },
};

function formatNumber(value: number, digits = 2): string {
  return Number.isFinite(value) ? value.toFixed(digits) : '—';
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Label>{label}</Label>
        <span className="font-mono text-sm text-primary">{formatNumber(value, step < 1 ? 1 : 0)} {unit}</span>
      </div>
      <Slider value={[value]} min={min} max={max} step={step} onValueChange={([next]) => onChange(next)} aria-label={label} />
    </div>
  );
}

function Metric({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-lg border border-border bg-muted/20 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-lg font-semibold">{value}<span className="ml-1 text-xs font-normal text-muted-foreground">{unit}</span></p>
    </div>
  );
}

export default function ProjectileMotionLab() {
  const [parameters, setParameters] = useState<ProjectileParameters>(DEFAULT_PROJECTILE_PARAMETERS);
  const [state, setState] = useState<ProjectileState>(() => createInitialProjectileState(DEFAULT_PROJECTILE_PARAMETERS));
  const [isRunning, setIsRunning] = useState(false);
  const [hasLaunched, setHasLaunched] = useState(false);
  const [targetDistance, setTargetDistance] = useState(28);
  const [prediction, setPrediction] = useState('');
  const [predictionResult, setPredictionResult] = useState<string | null>(null);
  const [challengeResult, setChallengeResult] = useState<string | null>(null);

  const stateRef = useRef(state);
  const parametersRef = useRef(parameters);
  const frameRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => { parametersRef.current = parameters; }, [parameters]);

  const summary = useMemo(() => calculateProjectileSummary(parameters), [parameters]);
  const idealRange = useMemo(() => calculateIdealRange(parameters), [parameters]);
  const comparisonParameters = useMemo(() => ({ ...parameters, angleDegrees: 60 }), [parameters]);
  const comparisonSummary = useMemo(() => calculateProjectileSummary(comparisonParameters), [comparisonParameters]);

  useEffect(() => {
    setTargetDistance((current) => Math.min(Math.max(current, 5), Math.max(5, Math.ceil(summary.range))));
  }, [summary.range]);

  const reset = (nextParameters = parametersRef.current) => {
    const initial = createInitialProjectileState(nextParameters);
    parametersRef.current = nextParameters;
    stateRef.current = initial;
    setParameters(nextParameters);
    setState(initial);
    setIsRunning(false);
    setHasLaunched(false);
    setChallengeResult(null);
    setPredictionResult(null);
    lastFrameRef.current = null;
  };

  const launch = () => {
    const initial = createInitialProjectileState(parametersRef.current);
    stateRef.current = initial;
    setState(initial);
    setHasLaunched(true);
    setChallengeResult(null);
    setIsRunning(true);
  };

  useEffect(() => {
    if (!isRunning) {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      lastFrameRef.current = null;
      return;
    }

    const animate = (timestamp: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = timestamp;
      const deltaTime = Math.min((timestamp - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = timestamp;
      const next = stepProjectile(stateRef.current, parametersRef.current, deltaTime);
      const landed = next.y <= 0 && next.time > 0;
      const visibleState = landed ? { ...next, y: 0 } : next;
      stateRef.current = visibleState;
      setState(visibleState);

      if (landed) {
        setIsRunning(false);
        const difference = Math.abs(visibleState.x - targetDistance);
        setChallengeResult(difference <= Math.max(1, targetDistance * 0.05)
          ? `Target reached: ${formatNumber(visibleState.x)} m, within 5% of the target.`
          : `The projectile landed at ${formatNumber(visibleState.x)} m, ${formatNumber(difference)} m from the target.`);
        return;
      }
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
      lastFrameRef.current = null;
    };
  }, [isRunning, targetDistance]);

  const trajectoryPath = useMemo(() => {
    const maxRange = Math.max(summary.range, 1);
    const maxHeight = Math.max(summary.maxHeight, 1);
    const toSvg = (point: ProjectileState) => `${50 + (point.x / maxRange) * 650},${300 - (point.y / maxHeight) * 250}`;
    return summary.trajectory.map((point, index) => `${index === 0 ? 'M' : 'L'} ${toSvg(point)}`).join(' ');
  }, [summary]);

  const livePosition = useMemo(() => {
    const maxRange = Math.max(summary.range, 1);
    const maxHeight = Math.max(summary.maxHeight, 1);
    return { x: 50 + (state.x / maxRange) * 650, y: 300 - (state.y / maxHeight) * 250 };
  }, [state, summary]);

  const updateParameter = <K extends keyof ProjectileParameters>(key: K, value: ProjectileParameters[K]) => {
    reset({ ...parametersRef.current, [key]: value });
  };

  const checkPrediction = () => {
    const predicted = Number(prediction);
    if (!Number.isFinite(predicted)) {
      setPredictionResult('Enter a number before checking your prediction.');
      return;
    }
    const error = Math.abs(predicted - summary.range);
    setPredictionResult(`The calculated range is ${formatNumber(summary.range)} m. Your prediction was ${formatNumber(error)} m away.`);
  };

  const trajectoryData = summary.trajectory.filter((_, index) => index % 4 === 0 || index === summary.trajectory.length - 1).map((point) => ({
    time: point.time,
    height: point.y,
    distance: point.x,
  }));

  const explanation = parameters.airResistance
    ? 'With air resistance enabled, drag grows with speed and opposes the velocity vector. The projectile loses range compared with the ideal vacuum model, and the numerical trajectory is integrated with fourth-order Runge–Kutta steps.'
    : 'In the ideal model, horizontal velocity stays constant while gravity changes vertical velocity. The trajectory is a parabola, and the launch angle controls the balance between horizontal range and vertical height.';

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
          <div>
            <Link to="/simulations" className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Simulation Hub</Link>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><Activity className="h-4 w-4" /> Interactive simulations</div>
            <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Projectile Motion Lab</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">Launch a projectile, change the conditions, and connect the measured trajectory to the equations of motion.</p>
          </div>
          <Badge variant="outline" className="hidden shrink-0 sm:inline-flex">Physics</Badge>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:px-10 lg:py-8">
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="border-b border-border bg-muted/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div><CardTitle className="flex items-center gap-2"><Gauge className="h-5 w-5 text-primary" /> Live trajectory</CardTitle><p className="mt-1 text-sm text-muted-foreground">Fourth-order Runge–Kutta integration of the projectile state</p></div>
                <Badge variant={isRunning ? 'default' : 'secondary'}>{isRunning ? 'In flight' : hasLaunched ? 'Landed / paused' : 'Ready to launch'}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 p-4 sm:p-6">
              <div className="rounded-lg border border-border bg-muted/20 p-2 sm:p-4">
                <svg viewBox="0 0 760 340" className="h-auto w-full" role="img" aria-label="Animated projectile trajectory">
                  <line x1="50" y1="300" x2="710" y2="300" className="stroke-border" strokeWidth="2" />
                  <line x1="50" y1="300" x2="50" y2="35" className="stroke-border" strokeWidth="2" />
                  <path d={trajectoryPath} fill="none" className="stroke-primary/45" strokeWidth="3" strokeDasharray="7 5" />
                  <line x1="50" y1="300" x2={50 + (parameters.initialVelocity * Math.cos((parameters.angleDegrees * Math.PI) / 180) / Math.max(summary.range, 1)) * 650 * 0.45} y2={300 - (parameters.initialVelocity * Math.sin((parameters.angleDegrees * Math.PI) / 180) / Math.max(summary.maxHeight, 1)) * 250 * 0.45} className="stroke-foreground/70" strokeWidth="2" markerEnd="url(#arrow)" />
                  <line x1={50 + (targetDistance / Math.max(summary.range, 1)) * 650} y1="300" x2={50 + (targetDistance / Math.max(summary.range, 1)) * 650} y2="270" className="stroke-destructive" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx={livePosition.x} cy={livePosition.y} r="8" className="fill-primary stroke-background" strokeWidth="3" />
                  <circle cx="50" cy="300" r="5" className="fill-foreground" />
                  <text x="56" y="30" className="fill-muted-foreground text-[11px]">height (m)</text>
                  <text x="690" y="318" className="fill-muted-foreground text-[11px]">x (m)</text>
                  <text x={50 + (targetDistance / Math.max(summary.range, 1)) * 650} y="265" textAnchor="middle" className="fill-destructive text-[10px]">target</text>
                  <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" className="fill-foreground/70" /></marker></defs>
                </svg>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button onClick={isRunning ? () => setIsRunning(false) : launch} className="min-w-28 gap-2">{isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{isRunning ? 'Pause' : hasLaunched ? 'Replay' : 'Launch'}</Button>
                <Button variant="outline" onClick={() => reset()} className="gap-2"><RotateCcw className="h-4 w-4" /> Reset</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Motion graphs</CardTitle><p className="text-sm text-muted-foreground">Actual calculated samples from the current physics model</p></CardHeader>
            <CardContent className="space-y-6">
              <ChartContainer config={chartConfig} className="h-64 w-full aspect-auto">
                <LineChart data={trajectoryData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}><CartesianGrid vertical={false} strokeDasharray="3 3" /><XAxis dataKey="time" tickFormatter={(value) => `${Number(value).toFixed(1)}s`} minTickGap={28} /><YAxis tickFormatter={(value) => `${Number(value).toFixed(0)}m`} width={42} /><ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="4 4" /><Tooltip formatter={(value) => [`${Number(value).toFixed(2)} m`, 'Height']} labelFormatter={(value) => `Time: ${Number(value).toFixed(2)} s`} /><Line type="monotone" dataKey="height" stroke="var(--color-height)" strokeWidth={2} dot={false} isAnimationActive={false} /></LineChart>
              </ChartContainer>
              <ChartContainer config={chartConfig} className="h-56 w-full aspect-auto">
                <LineChart data={trajectoryData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}><CartesianGrid vertical={false} strokeDasharray="3 3" /><XAxis dataKey="time" tickFormatter={(value) => `${Number(value).toFixed(1)}s`} minTickGap={28} /><YAxis tickFormatter={(value) => `${Number(value).toFixed(0)}m`} width={42} /><Tooltip formatter={(value) => [`${Number(value).toFixed(2)} m`, 'Distance']} labelFormatter={(value) => `Time: ${Number(value).toFixed(2)} s`} /><Line type="monotone" dataKey="distance" stroke="var(--color-distance)" strokeWidth={2} dot={false} isAnimationActive={false} /></LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card><CardHeader><CardTitle>Launch controls</CardTitle></CardHeader><CardContent className="space-y-5">
            <SliderControl label="Launch angle" value={parameters.angleDegrees} min={PROJECTILE_LIMITS.angleDegrees.min} max={PROJECTILE_LIMITS.angleDegrees.max} step={PROJECTILE_LIMITS.angleDegrees.step} unit="°" onChange={(value) => updateParameter('angleDegrees', value)} />
            <SliderControl label="Initial velocity" value={parameters.initialVelocity} min={PROJECTILE_LIMITS.initialVelocity.min} max={PROJECTILE_LIMITS.initialVelocity.max} step={PROJECTILE_LIMITS.initialVelocity.step} unit="m/s" onChange={(value) => updateParameter('initialVelocity', value)} />
            <SliderControl label="Gravity" value={parameters.gravity} min={PROJECTILE_LIMITS.gravity.min} max={PROJECTILE_LIMITS.gravity.max} step={PROJECTILE_LIMITS.gravity.step} unit="m/s²" onChange={(value) => updateParameter('gravity', value)} />
            <Separator />
            <div className="flex items-center justify-between gap-3"><div><Label htmlFor="air-resistance">Air resistance</Label><p className="text-xs text-muted-foreground">Quadratic drag approximation</p></div><Switch id="air-resistance" checked={parameters.airResistance} onCheckedChange={(checked) => updateParameter('airResistance', checked)} /></div>
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Measurements</CardTitle></CardHeader><CardContent className="grid grid-cols-2 gap-3">
            <Metric label="Range" value={formatNumber(summary.range)} unit="m" /><Metric label="Max height" value={formatNumber(summary.maxHeight)} unit="m" /><Metric label="Flight time" value={formatNumber(summary.flightTime)} unit="s" /><Metric label="Current time" value={formatNumber(state.time)} unit="s" /><Metric label="Current x" value={formatNumber(state.x)} unit="m" /><Metric label="Current y" value={formatNumber(state.y)} unit="m" /><Metric label="Horizontal velocity" value={formatNumber(state.velocityX)} unit="m/s" /><Metric label="Vertical velocity" value={formatNumber(state.velocityY)} unit="m/s" />
          </CardContent></Card>

          <Card><CardHeader><CardTitle className="flex items-center gap-2"><Target className="h-5 w-5 text-primary" /> Target challenge</CardTitle><p className="text-sm text-muted-foreground">Set a landing distance, then launch within 5% of it.</p></CardHeader><CardContent className="space-y-4">
            <SliderControl label="Target distance" value={targetDistance} min={5} max={Math.max(5, Math.ceil(summary.range))} step={1} unit="m" onChange={setTargetDistance} />
            {challengeResult && <p className="rounded-md bg-muted/30 p-3 text-sm">{challengeResult}</p>}
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><Trophy className="h-4 w-4 text-primary" /> Try changing the angle before replaying.</div>
          </CardContent></Card>

          <Card><CardHeader><CardTitle>Predict before launching</CardTitle></CardHeader><CardContent className="space-y-3"><Label htmlFor="prediction">What range do you predict?</Label><div className="flex gap-2"><Input id="prediction" type="number" min="0" value={prediction} onChange={(event) => setPrediction(event.target.value)} placeholder="metres" /><Button variant="outline" onClick={checkPrediction}>Check</Button></div>{predictionResult && <p className="text-sm text-muted-foreground">{predictionResult}</p>}</CardContent></Card>

          <Card><CardHeader><CardTitle>Angle comparison</CardTitle></CardHeader><CardContent className="space-y-3 text-sm"><p className="text-muted-foreground">At the same launch speed and gravity, a 60° launch reaches:</p><div className="flex items-baseline justify-between"><span>Current angle ({parameters.angleDegrees}°)</span><strong>{formatNumber(summary.range)} m</strong></div><div className="flex items-baseline justify-between"><span>Comparison angle (60°)</span><strong>{formatNumber(comparisonSummary.range)} m</strong></div><p className="text-xs text-muted-foreground">The ideal vacuum maximum occurs near 45°, but drag and changed conditions can shift the best angle.</p></CardContent></Card>

          <Card><CardHeader><CardTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary" /> Science note</CardTitle></CardHeader><CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground"><p>{explanation}</p><p className="rounded-md bg-muted/30 p-3 font-mono text-xs text-foreground">x(t) = v₀ cos(θ)t<br />y(t) = v₀ sin(θ)t − ½gt²<br />ideal range = v₀² sin(2θ) / g</p><p>For this launch, the ideal range estimate is {formatNumber(idealRange)} m.</p></CardContent></Card>
        </div>
      </main>
    </div>
  );
}
