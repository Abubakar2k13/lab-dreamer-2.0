import { useMemo, useState } from 'react';
import { CircuitBoard, Gauge, Info, RotateCcw, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { calculateCircuit, type CircuitParameters, type CircuitTopology } from '@/lib/circuitSimulation';

const DEFAULT_PARAMETERS: CircuitParameters = {
  topology: 'series',
  voltage: 12,
  resistance1: 10,
  resistance2: 20,
};

const format = (value: number, digits = 2) => Number.isFinite(value) ? value.toFixed(digits) : '—';

function Resistor({ x, y, label }: { x: number; y: number; label: string }) {
  return <g>
    <rect x={x} y={y} width="66" height="30" rx="6" className="fill-primary/15 stroke-primary" strokeWidth="2" />
    <text x={x + 33} y={y + 20} textAnchor="middle" className="fill-foreground text-[12px]">{label}</text>
  </g>;
}

function CircuitDiagram({ topology, voltage }: { topology: CircuitTopology; voltage: number }) {
  const currentColor = voltage > 0 ? 'stroke-primary' : 'stroke-muted-foreground';
  return <svg viewBox="0 0 520 230" className="h-auto w-full" role="img" aria-label={`${topology} circuit diagram`}>
    <text x="260" y="22" textAnchor="middle" className="fill-muted-foreground text-[12px]">{topology === 'series' ? 'Series circuit' : 'Parallel circuit'}</text>
    <circle cx="72" cy="115" r="24" className="fill-amber-500/15 stroke-amber-500" strokeWidth="2" />
    <text x="72" y="120" textAnchor="middle" className="fill-foreground text-[12px]">{format(voltage, 0)} V</text>
    {topology === 'series' ? <>
      <path d="M96 115 H150 M216 115 H285 M351 115 H448 V174 H72 V139" fill="none" className={currentColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Resistor x={150} y={100} label="R₁" />
      <Resistor x={285} y={100} label="R₂" />
    </> : <>
      <path d="M96 115 H145 M145 115 V62 H195 M145 115 V168 H195 M261 62 H385 V115 H448 V174 H72 V139 M261 168 H385 V115" fill="none" className={currentColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Resistor x={195} y={47} label="R₁" />
      <Resistor x={195} y={153} label="R₂" />
    </>}
    <text x="260" y="210" textAnchor="middle" className="fill-muted-foreground text-[11px]">Ideal wires • DC source • Ohm's law</text>
  </svg>;
}

export default function CircuitsLab() {
  const [parameters, setParameters] = useState(DEFAULT_PARAMETERS);
  const results = useMemo(() => calculateCircuit(parameters), [parameters]);
  const update = (key: keyof CircuitParameters, value: number) => setParameters((current) => ({ ...current, [key]: value }));
  const setTopology = (topology: CircuitTopology) => setParameters((current) => ({ ...current, topology }));
  const reset = () => setParameters(DEFAULT_PARAMETERS);
  const explanation = parameters.topology === 'series'
    ? `In a series circuit, the same ${format(results.totalCurrent, 2)} A current passes through both resistors. The voltage divides in proportion to resistance.`
    : `In a parallel circuit, each branch receives the full ${format(parameters.voltage, 1)} V source voltage. The lower-resistance branch carries more current.`;

  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
        <div><div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><CircuitBoard className="h-4 w-4" /> Interactive simulations</div><h1 className="text-2xl font-semibold sm:text-3xl">Circuits Lab</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">Build an ideal series or parallel circuit and use Ohm’s law to connect voltage, resistance, current, and power.</p></div>
        <Badge variant="outline" className="hidden shrink-0 sm:inline-flex">Physics</Badge>
      </div>
    </header>
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)] lg:px-10 lg:py-8">
      <div className="space-y-6">
        <Card className="overflow-hidden"><CardHeader className="border-b border-border bg-muted/20"><div className="flex flex-wrap items-center justify-between gap-3"><div><CardTitle className="flex items-center gap-2"><Zap className="h-5 w-5 text-primary" /> Live circuit model</CardTitle><p className="mt-1 text-sm text-muted-foreground">Calculated from V = IR and P = VI</p></div><Badge>{parameters.topology === 'series' ? 'Series' : 'Parallel'}</Badge></div></CardHeader><CardContent className="space-y-5 p-4 sm:p-6"><div className="rounded-lg border border-border bg-muted/20 p-2 sm:p-4"><CircuitDiagram topology={parameters.topology} voltage={parameters.voltage} /></div><div className="flex flex-wrap items-center justify-center gap-2"><Button variant={parameters.topology === 'series' ? 'default' : 'outline'} onClick={() => setTopology('series')}>Series circuit</Button><Button variant={parameters.topology === 'parallel' ? 'default' : 'outline'} onClick={() => setTopology('parallel')}>Parallel circuit</Button><Button variant="outline" onClick={reset} className="gap-2"><RotateCcw className="h-4 w-4" /> Reset</Button></div></CardContent></Card>
        <Card><CardHeader><CardTitle>Measurements</CardTitle><p className="text-sm text-muted-foreground">Values update as you change the source and resistors.</p></CardHeader><CardContent className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3"><div><p className="text-muted-foreground">Equivalent resistance</p><p className="mt-1 text-lg font-semibold">{format(results.equivalentResistance)} Ω</p></div><div><p className="text-muted-foreground">Total current</p><p className="mt-1 text-lg font-semibold">{format(results.totalCurrent)} A</p></div><div><p className="text-muted-foreground">Total power</p><p className="mt-1 text-lg font-semibold">{format(results.totalPower)} W</p></div><div><p className="text-muted-foreground">R₁ current</p><p className="mt-1 text-lg font-semibold">{format(results.current1)} A</p></div><div><p className="text-muted-foreground">R₂ current</p><p className="mt-1 text-lg font-semibold">{format(results.current2)} A</p></div><div><p className="text-muted-foreground">Voltage across R₁ / R₂</p><p className="mt-1 text-lg font-semibold">{format(results.voltage1)} / {format(results.voltage2)} V</p></div></CardContent></Card>
      </div>
      <div className="space-y-6"><Card><CardHeader><CardTitle className="flex items-center gap-2"><Gauge className="h-5 w-5 text-primary" /> Experiment controls</CardTitle></CardHeader><CardContent className="space-y-5"><div className="space-y-2"><div className="flex items-center justify-between gap-3"><Label>Source voltage</Label><span className="font-mono text-sm text-primary">{format(parameters.voltage, 1)} V</span></div><Slider value={[parameters.voltage]} min={1} max={24} step={0.5} onValueChange={([value]) => update('voltage', value)} /></div><div className="space-y-2"><div className="flex items-center justify-between gap-3"><Label>Resistor R₁</Label><span className="font-mono text-sm text-primary">{format(parameters.resistance1, 1)} Ω</span></div><Slider value={[parameters.resistance1]} min={1} max={100} step={1} onValueChange={([value]) => update('resistance1', value)} /></div><div className="space-y-2"><div className="flex items-center justify-between gap-3"><Label>Resistor R₂</Label><span className="font-mono text-sm text-primary">{format(parameters.resistance2, 1)} Ω</span></div><Slider value={[parameters.resistance2]} min={1} max={100} step={1} onValueChange={([value]) => update('resistance2', value)} /></div></CardContent></Card><Card><CardHeader><CardTitle className="flex items-center gap-2"><Info className="h-5 w-5 text-primary" /> What is happening?</CardTitle></CardHeader><CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground"><p>{explanation}</p><p>Increasing voltage increases current. Increasing resistance reduces current in that path. Power shows how quickly each resistor transfers electrical energy as heat.</p></CardContent></Card></div>
    </main>
  </div>;
}
