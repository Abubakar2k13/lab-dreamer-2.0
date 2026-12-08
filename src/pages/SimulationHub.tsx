import { ArrowUpRight, Atom, Beaker, CheckCircle2, ChevronRight, CircuitBoard, FlaskConical, Microscope, Sparkles, Target, TestTube, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const categories = [
  {
    label: 'Physics',
    description: 'Model motion, forces, energy, and measurable systems.',
    icon: Atom,
    className: 'text-physics',
    surfaceClassName: 'bg-physics/10',
    status: '6 available',
  },
  {
    label: 'Chemistry',
    description: 'Explore reactions, properties, and changes at the molecular scale.',
    icon: Beaker,
    className: 'text-chemistry',
    surfaceClassName: 'bg-chemistry/10',
    status: '3 available',
  },
  {
    label: 'Biology',
    description: 'Investigate living systems, cells, and biological processes.',
    icon: Microscope,
    className: 'text-biology',
    surfaceClassName: 'bg-biology/10',
    status: '1 available',
  },
];

export default function SimulationHub() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background/95 px-4 py-5 backdrop-blur sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-4 w-4" />
              Interactive simulations
            </div>
            <h1 className="text-2xl font-semibold sm:text-3xl">Simulation Hub</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Choose a focused virtual lab, change the conditions, and learn from measurements produced by the model.
            </p>
          </div>
          <Badge variant="outline" className="hidden shrink-0 sm:inline-flex">Lab Dreamer 2.0</Badge>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
          <Card className="overflow-hidden border-primary/25 bg-primary/5">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <Badge className="mb-4 gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> Available now</Badge>
                  <h2 className="text-2xl font-semibold sm:text-3xl">Pendulum Lab</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    Measure oscillation in a live ideal-pendulum model. Change the length, initial angle, and gravity, then compare the measured period with the textbook estimate.
                  </p>
                  <Button asChild className="mt-6 gap-2">
                    <Link to="/simulations/pendulum">Open Pendulum Lab <ArrowUpRight className="h-4 w-4" /></Link>
                  </Button>
                </div>
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-background/80 text-primary sm:h-36 sm:w-36">
                  <div className="relative h-24 w-20">
                    <div className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-foreground" />
                    <div className="absolute left-1/2 top-3 h-16 w-0.5 origin-top -rotate-12 bg-primary" />
                    <div className="absolute left-[38%] top-[4.2rem] h-7 w-7 rounded-full border-4 border-primary/20 bg-primary" />
                    <div className="absolute bottom-1 left-1/2 h-px w-16 -translate-x-1/2 bg-border" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FlaskConical className="h-5 w-5 text-primary" /> What makes a lab interactive?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>Every simulation connects controls to a scientific model, then turns the model output into visible motion and measurable results.</p>
              <Separator />
              <div className="space-y-3">
                <div className="flex gap-3"><span className="font-mono text-primary">01</span><span>Change one variable at a time.</span></div>
                <div className="flex gap-3"><span className="font-mono text-primary">02</span><span>Observe the system respond in real time.</span></div>
                <div className="flex gap-3"><span className="font-mono text-primary">03</span><span>Use measurements to explain what happened.</span></div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Target className="h-5 w-5" />
                </span>
                <Badge>Available now</Badge>
              </div>
              <h2 className="mt-5 text-xl font-semibold">Projectile Motion Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                Launch a projectile, tune the angle, velocity, and gravity, then compare its measured range and height with the equations of motion.
              </p>
              <Button asChild className="mt-5 w-fit gap-2">
                <Link to="/simulations/projectile">Open Projectile Lab <ArrowUpRight className="h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex h-full flex-col justify-center p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Physics collection</p>
              <h2 className="mt-2 text-xl font-semibold">Measure, predict, explain</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Compare periodic motion, two-dimensional motion, and harmonic oscillation while keeping every graph grounded in calculated data.
              </p>
            </CardContent>
          </Card>
          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><CircuitBoard className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Circuits Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Build series and parallel circuits, vary voltage and resistance, and measure current, equivalent resistance, and power.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/simulations/circuits">Open Circuits Lab <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          <Card className="border-chemistry/25 bg-chemistry/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-chemistry/10 text-chemistry"><TestTube className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">pH &amp; Titration Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Add strong base to strong acid, observe the neutralization curve, and identify the equivalence volume.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/simulations/ph-titration">Open Titration Lab <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card className="border-chemistry/25 bg-chemistry/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-chemistry/10 text-chemistry"><Beaker className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Molecular Builder</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Assemble atoms and bonds, check valence, and learn how molecular formula and mass emerge from a structure.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/chemistry/molecular-builder">Open Molecular Builder <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Waves className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Double Pendulum Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">See coupled nonlinear motion in action, track energy, and measure how a tiny change in starting angle can create chaotic divergence.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/simulations/double-pendulum">Open Double Pendulum <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Waves className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Wave Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Explore traveling, transverse, longitudinal, and standing waves with live particles, graphs, and interference.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/simulations/waves">Open Wave Lab <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary"><Waves className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Spring Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Change mass, stiffness, displacement, and damping to measure harmonic motion and energy.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/simulations/spring">Open Spring Lab <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          <Card className="border-biology/25 bg-biology/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-biology/10 text-biology"><Microscope className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Cell Explorer</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Compare animal and plant cells, inspect organelles, and test your understanding of cell function.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/biology/cell-explorer">Open Cell Explorer <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          <Card className="border-chemistry/25 bg-chemistry/[0.03]">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-lg bg-chemistry/10 text-chemistry"><Beaker className="h-5 w-5" /></span><Badge>Available now</Badge></div>
              <h2 className="mt-5 text-xl font-semibold">Reaction Lab</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">Balance equations, vary reactant amounts, and identify limiting reagents with real stoichiometric calculations.</p>
              <Button asChild className="mt-5 w-fit gap-2"><Link to="/chemistry/reaction-lab">Open Reaction Lab <ArrowUpRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Explore by discipline</p>
            <h2 className="text-xl font-semibold sm:text-2xl">A growing collection of virtual labs</h2>
            <p className="mt-1 text-sm text-muted-foreground">The current collection is live today, and future labs will use the same measurement-first approach.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.label} className="h-full">
                  <CardContent className="flex h-full flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${category.surfaceClassName}`}>
                        <Icon className={`h-5 w-5 ${category.className}`} />
                      </span>
                      <Badge variant="outline" className="text-xs">{category.status}</Badge>
                    </div>
                    <h3 className="mt-5 font-semibold">{category.label}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-lg border border-dashed border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-semibold">Ready to design your own investigation?</h2>
            <p className="mt-1 text-sm text-muted-foreground">Create an experiment, then return here when its interactive lab is available.</p>
          </div>
          <Button asChild variant="outline" className="shrink-0 gap-2">
            <Link to="/">Back to dashboard <ChevronRight className="h-4 w-4" /></Link>
          </Button>
        </section>
      </main>
    </div>
  );
}
