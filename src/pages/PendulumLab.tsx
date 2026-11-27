import { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Gauge, Info, Pause, Play, RotateCcw, TimerReset } from 'lucide-react';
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
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  calculateSmallAnglePeriod,
  createInitialPendulumState,
  DEFAULT_PENDULUM_PARAMETERS,
  degreesToRadians,
  PENDULUM_LIMITS,
  radiansToDegrees,
  stepPendulum,
  toPendulumSample,
  type PendulumParameters,
  type PendulumSample,
  type PendulumState,
} from '@/lib/pendulumSimulation';

const chartConfig: ChartConfig = {
  angleDegrees: {
    label: 'Angle',
    color: 'hsl(var(--primary))',
  },
};

interface CrossingTracker {
  lastUpwardCrossing: number | null;
}

function formatNumber(value: number, digits = 2): string {
  return value.toFixed(digits);
}

function getCrossingTime(previous: PendulumState, next: PendulumState): number {
  const difference = next.angle - previous.angle;
  if (difference === 0) return next.time;
  const fraction = Math.max(0, Math.min(1, -previous.angle / difference));
  return previous.time + (next.time - previous.time) * fraction;
}

export default function PendulumLab() {
  const [parameters, setParameters] = useState<PendulumParameters>(DEFAULT_PENDULUM_PARAMETERS);
  const [simulationState, setSimulationState] = useState<PendulumState>(() =>
    createInitialPendulumState(DEFAULT_PENDULUM_PARAMETERS),
  );
  const [samples, setSamples] = useState<PendulumSample[]>(() => [
    toPendulumSample(createInitialPendulumState(DEFAULT_PENDULUM_PARAMETERS)),
  ]);
  const [isRunning, setIsRunning] = useState(false);
  const [oscillationCount, setOscillationCount] = useState(0);
  const [measuredPeriod, setMeasuredPeriod] = useState<number | null>(null);

  const parametersRef = useRef(parameters);
  const stateRef = useRef(simulationState);
  const samplesRef = useRef(samples);
  const animationFrameRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number | null>(null);
  const lastSampleTimeRef = useRef(0);
  const crossingTrackerRef = useRef<CrossingTracker>({ lastUpwardCrossing: null });

  useEffect(() => {
    parametersRef.current = parameters;
  }, [parameters]);

  useEffect(() => {
    stateRef.current = simulationState;
  }, [simulationState]);

  useEffect(() => {
    samplesRef.current = samples;
  }, [samples]);

  const resetSimulation = (nextParameters = parametersRef.current) => {
    const initialState = createInitialPendulumState(nextParameters);
    parametersRef.current = nextParameters;
    stateRef.current = initialState;
    samplesRef.current = [toPendulumSample(initialState)];
    lastSampleTimeRef.current = 0;
    crossingTrackerRef.current = { lastUpwardCrossing: null };
    setParameters(nextParameters);
    setSimulationState(initialState);
    setSamples(samplesRef.current);
    setOscillationCount(0);
    setMeasuredPeriod(null);
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning) {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      lastFrameTimeRef.current = null;
      return;
    }

    const animate = (timestamp: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = timestamp;
      }

      const deltaTime = Math.min((timestamp - lastFrameTimeRef.current) / 1000, 0.05);
      lastFrameTimeRef.current = timestamp;

      const previousState = stateRef.current;
      const nextState = stepPendulum(previousState, parametersRef.current, deltaTime);
      stateRef.current = nextState;
      setSimulationState(nextState);

      if (previousState.angle < 0 && nextState.angle >= 0 && nextState.angularVelocity > 0) {
        const crossingTime = getCrossingTime(previousState, nextState);
        const previousCrossing = crossingTrackerRef.current.lastUpwardCrossing;
        if (previousCrossing !== null) {
          setMeasuredPeriod(crossingTime - previousCrossing);
        }
        crossingTrackerRef.current.lastUpwardCrossing = crossingTime;
        setOscillationCount((count) => count + 1);
      }

      if (nextState.time - lastSampleTimeRef.current >= 0.05) {
        const nextSamples = [...samplesRef.current, toPendulumSample(nextState)].slice(-240);
        samplesRef.current = nextSamples;
        lastSampleTimeRef.current = nextState.time;
        setSamples(nextSamples);
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      lastFrameTimeRef.current = null;
    };
  }, [isRunning]);

  const theoreticalPeriod = useMemo(() => calculateSmallAnglePeriod(parameters), [parameters]);
  const currentAngleDegrees = radiansToDegrees(simulationState.angle);
  const visualLength = 118 + ((parameters.length - PENDULUM_LIMITS.length.min) /
    (PENDULUM_LIMITS.length.max - PENDULUM_LIMITS.length.min)) * 72;
  const pivotX = 200;
  const pivotY = 32;
  const bobX = pivotX + visualLength * Math.sin(simulationState.angle);
  const bobY = pivotY + visualLength * Math.cos(simulationState.angle);
  const bobRadius = 13;

  const measuredPeriodDifference = measuredPeriod
    ? ((measuredPeriod - theoreticalPeriod) / theoreticalPeriod) * 100
    : null;

  const explanation = (() => {
    const direction = simulationState.angularVelocity > 0 ? 'moving toward the right' : 'moving toward the left';
    const amplitudeNote = parameters.initialAngle > 15
      ? 'At this larger angle, the nonlinear model captures the period becoming slightly longer than the small-angle estimate.'
      : 'At this modest angle, the small-angle estimate is a close approximation to the numerical result.';

    return `The bob is currently ${direction} at ${formatNumber(Math.abs(currentAngleDegrees), 1)}° from equilibrium. Gravity provides the restoring component that accelerates the bob toward the lowest point, then inertia carries it upward on the other side. ${amplitudeNote}`;
  })();

  const updateParameter = (key: keyof PendulumParameters, value: number) => {
    resetSimulation({ ...parametersRef.current, [key]: value });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Activity className="h-4 w-4" />
              Interactive simulations
            </div>
            <h1 className="text-2xl font-semibold sm:text-3xl">Pendulum Lab</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Explore how length, starting angle, and gravity shape the motion of an ideal pendulum.
            </p>
          </div>
          <Badge variant="outline" className="hidden shrink-0 sm:inline-flex">Physics</Badge>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)] lg:px-10 lg:py-8">
        <div className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="border-b border-border bg-muted/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="flex items-center gap-2"><Gauge className="h-5 w-5 text-primary" /> Live pendulum</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">Numerically integrated using θ'' = −(g/L) sin(θ)</p>
                </div>
                <Badge variant={isRunning ? 'default' : 'secondary'}>{isRunning ? 'Running' : 'Paused'}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 p-4 sm:p-6">
              <div className="rounded-lg border border-border bg-muted/20 p-2 sm:p-4">
                <svg viewBox="0 0 400 260" className="h-auto w-full" role="img" aria-label="Animated pendulum visualization">
                  <line x1="70" y1={pivotY} x2="330" y2={pivotY} className="stroke-border" strokeWidth="2" />
                  <line x1={pivotX} y1={pivotY - 8} x2={pivotX} y2={pivotY + 8} className="stroke-muted-foreground/60" strokeWidth="2" />
                  <path d={`M ${pivotX - 48} ${pivotY + 60} A 52 52 0 0 1 ${pivotX + 48} ${pivotY + 60}`} fill="none" className="stroke-primary/25" strokeWidth="2" strokeDasharray="4 4" />
                  <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
                  <circle cx={pivotX} cy={pivotY} r="7" className="fill-foreground" />
                  <circle cx={bobX} cy={bobY} r={bobRadius + 4} className="fill-primary/15" />
                  <circle cx={bobX} cy={bobY} r={bobRadius} className="fill-primary stroke-background" strokeWidth="3" />
                  <text x="200" y="236" textAnchor="middle" className="fill-muted-foreground text-[11px]">Equilibrium</text>
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button onClick={() => setIsRunning((running) => !running)} className="min-w-28 gap-2">
                  {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {isRunning ? 'Pause' : 'Play'}
                </Button>
                <Button variant="outline" onClick={() => resetSimulation()} className="gap-2">
                  <RotateCcw className="h-4 w-4" /> Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Motion graph</CardTitle>
              <p className="text-sm text-muted-foreground">Live angular displacement from the numerical simulation</p>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-64 w-full aspect-auto">
                <LineChart data={samples} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="time" tickFormatter={(value) => `${Number(value).toFixed(1)}s`} minTickGap={28} />
                  <YAxis tickFormatter={(value) => `${Number(value).toFixed(0)}°`} width={42} domain={['auto', 'auto']} />
                  <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" strokeDasharray="4 4" />
                  <Tooltip labelFormatter={(value) => `Time: ${Number(value).toFixed(2)} s`} formatter={(value) => [`${Number(value).toFixed(2)}°`, 'Angle']} />
                  <Line type="monotone" dataKey="angleDegrees" stroke="var(--color-angleDegrees)" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Experiment controls</CardTitle>
              <p className="text-sm text-muted-foreground">Changing a parameter resets the trial so the effect is easy to compare.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <ParameterControl label="Pendulum length" value={parameters.length} unit="m" min={PENDULUM_LIMITS.length.min} max={PENDULUM_LIMITS.length.max} step={PENDULUM_LIMITS.length.step} onChange={(value) => updateParameter('length', value)} />
              <ParameterControl label="Initial angle" value={parameters.initialAngle} unit="°" min={PENDULUM_LIMITS.initialAngle.min} max={PENDULUM_LIMITS.initialAngle.max} step={PENDULUM_LIMITS.initialAngle.step} onChange={(value) => updateParameter('initialAngle', value)} />
              <ParameterControl label="Gravity" value={parameters.gravity} unit="m/s²" min={PENDULUM_LIMITS.gravity.min} max={PENDULUM_LIMITS.gravity.max} step={PENDULUM_LIMITS.gravity.step} onChange={(value) => updateParameter('gravity', value)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><TimerReset className="h-5 w-5 text-primary" /> Measurements</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <Measurement label="Elapsed time" value={`${formatNumber(simulationState.time, 2)} s`} />
              <Measurement label="Oscillations" value={`${oscillationCount}`} />
              <Measurement label="Measured period" value={measuredPeriod ? `${formatNumber(measuredPeriod, 3)} s` : 'Waiting…'} />
              <Measurement label="Reference period" value={`${formatNumber(theoreticalPeriod, 3)} s`} />
              <Measurement label="Current angle" value={`${formatNumber(currentAngleDegrees, 1)}°`} />
              <Measurement label="Angular speed" value={`${formatNumber(Math.abs(simulationState.angularVelocity), 2)} rad/s`} />
            </CardContent>
          </Card>

          <Card className="border-primary/25 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary" /> What is happening?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>{explanation}</p>
              {measuredPeriodDifference !== null && (
                <p className="rounded-md border border-primary/20 bg-background/60 p-3 text-foreground">
                  The measured period is {formatNumber(Math.abs(measuredPeriodDifference), 1)}% {measuredPeriodDifference >= 0 ? 'longer' : 'shorter'} than the small-angle reference.
                </p>
              )}
              <p className="text-xs">The model assumes a massless string, a point mass, no air resistance, and constant gravity.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

interface ParameterControlProps {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function ParameterControl({ label, value, unit, min, max, step, onChange }: ParameterControlProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <Label>{label}</Label>
        <span className="rounded-md bg-muted px-2 py-1 font-mono text-xs tabular-nums">{formatNumber(value, step < 1 ? 1 : 0)} {unit}</span>
      </div>
      <Slider aria-label={label} min={min} max={max} step={step} value={[value]} onValueChange={([nextValue]) => onChange(nextValue)} />
      <div className="flex justify-between text-xs text-muted-foreground"><span>{min} {unit}</span><span>{max} {unit}</span></div>
    </div>
  );
}

function Measurement({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-muted/20 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold tabular-nums">{value}</p>
    </div>
  );
}
