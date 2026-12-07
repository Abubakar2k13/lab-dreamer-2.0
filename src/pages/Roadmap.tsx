import { ArrowLeft, Beaker, CheckCircle2, Clock3, FlaskConical, Lightbulb, Microscope, Rocket, Sparkles, Target, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BrandMark } from '@/components/BrandMark';

const plannedLabs = [
  { title: 'Circuits Lab', discipline: 'Physics', icon: Waves, status: 'Next up', description: 'Build series and parallel circuits, vary voltage and resistance, and measure current with Ohm’s law.', color: 'text-physics' },
  { title: 'pH & Titration Lab', discipline: 'Chemistry', icon: Beaker, status: 'Planned', description: 'Test acids and bases, add titrant, and identify neutralization points from a live pH curve.', color: 'text-chemistry' },
  { title: 'Friction & Inclined Plane', discipline: 'Physics', icon: Target, status: 'Planned', description: 'Compare static and kinetic friction while changing mass, surface, and incline angle.', color: 'text-physics' },
  { title: 'Genetics Lab', discipline: 'Biology', icon: Microscope, status: 'Planned', description: 'Model inheritance patterns, run virtual crosses, and connect genotype probabilities to phenotype.', color: 'text-biology' },
  { title: 'Gas Laws Lab', discipline: 'Chemistry', icon: FlaskConical, status: 'Exploring', description: 'Explore pressure, volume, temperature, and amount of gas with a measurable particle model.', color: 'text-chemistry' },
];

const updates = [
  { date: 'December 2026', title: 'Spring Lab added', description: 'A damped harmonic oscillator now includes live displacement, energy, period, and frequency measurements.' },
  { date: 'December 2026', title: 'Reaction Lab added', description: 'Balance reactions, adjust reactants, and identify limiting reagents with real stoichiometric calculations.' },
  { date: 'December 2026', title: 'Cell Explorer added', description: 'Compare plant and animal cells, inspect organelles, and test your understanding with a quiz.' },
  { date: 'December 2026', title: 'Navigation reliability improved', description: 'The sidebar now scrolls independently so the account controls remain visible as the lab collection grows.' },
];

export default function Roadmap() {
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10"><div className="mx-auto flex max-w-7xl items-start justify-between gap-4"><div><div className="mb-3 flex items-center gap-3"><BrandMark className="h-9 w-9" /><div className="text-xs font-semibold uppercase tracking-wider text-primary"><span className="flex items-center gap-2"><Sparkles className="h-4 w-4" /> Product roadmap</span></div></div><h1 className="text-2xl font-semibold sm:text-3xl">Roadmap & updates</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">See what is coming next to Lab Dreamer and follow the work that has already shipped.</p></div><Button asChild variant="outline" className="hidden shrink-0 gap-2 sm:inline-flex"><Link to="/"><ArrowLeft className="h-4 w-4" /> Dashboard</Link></Button></div></header>
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
      <Card className="border-primary/25 bg-primary/[0.04]"><CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div className="flex gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Rocket className="h-5 w-5" /></span><div><h2 className="font-semibold">A growing collection of virtual labs</h2><p className="mt-1 text-sm leading-relaxed text-muted-foreground">Statuses show intent, not a promise of a specific release date. Each lab will be validated before it is marked available.</p></div></div><Badge variant="outline" className="w-fit shrink-0">Updated December 2026</Badge></CardContent></Card>
      <Tabs defaultValue="upcoming" className="space-y-6"><TabsList><TabsTrigger value="upcoming" className="gap-2"><Clock3 className="h-4 w-4" /> Upcoming labs</TabsTrigger><TabsTrigger value="updates" className="gap-2"><CheckCircle2 className="h-4 w-4" /> Release updates</TabsTrigger></TabsList>
        <TabsContent value="upcoming" className="space-y-5"><div><h2 className="text-xl font-semibold">Planned labs</h2><p className="mt-1 text-sm text-muted-foreground">Priorities may change as scientific models and classroom feedback are reviewed.</p></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{plannedLabs.map((lab) => { const Icon = lab.icon; return <Card key={lab.title} className="flex h-full flex-col"><CardHeader><div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10"><Icon className={`h-5 w-5 ${lab.color}`} /></span><Badge variant={lab.status === 'Next up' ? 'default' : 'outline'}>{lab.status}</Badge></div><CardTitle className="mt-4">{lab.title}</CardTitle></CardHeader><CardContent className="flex flex-1 flex-col"><p className="text-sm leading-relaxed text-muted-foreground">{lab.description}</p><p className="mt-auto pt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">{lab.discipline}</p></CardContent></Card>; })}</div></TabsContent>
        <TabsContent value="updates" className="space-y-4"><div><h2 className="text-xl font-semibold">What’s new</h2><p className="mt-1 text-sm text-muted-foreground">A concise record of recent Lab Dreamer improvements.</p></div><div className="space-y-3">{updates.map((update) => <Card key={update.title}><CardContent className="flex gap-4 p-5"><span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><CheckCircle2 className="h-4 w-4" /></span><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{update.title}</h3><Badge variant="outline" className="text-xs">{update.date}</Badge></div><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{update.description}</p></div></CardContent></Card>)}</div></TabsContent>
      </Tabs>
      <Card><CardContent className="flex gap-4 p-5"><Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><p className="text-sm leading-relaxed text-muted-foreground">Every planned lab will follow the same standard: meaningful controls, scientific calculations separated from the UI, measured output, responsive design, and a production build check.</p></CardContent></Card>
    </main>
  </div>;
}
