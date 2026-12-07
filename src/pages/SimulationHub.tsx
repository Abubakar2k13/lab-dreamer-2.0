import { ArrowUpRight, Atom, Beaker, CheckCircle2, ChevronRight, FlaskConical, Microscope, Sparkles, Target, Waves } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const categories = [
  {
    label: 'Physics',
    description: 'The Pendulum Lab is available now; additional physics labs are planned.',
    icon: Atom,
    className: 'text-physics',
    surfaceClassName: 'bg-physics/10',
    status: '1 available',
  },
  {
    label: 'Chemistry',
    description: 'Chemistry simulations are planned for a future release.',
    icon: Beaker,
    className: 'text-chemistry',
    surfaceClassName: 'bg-chemistry/10',
    status: 'Planned',
  },
  {
    label: 'Biology',
    description: 'Biology simulations are planned for a future release.',
    icon: Microscope,
    className: 'text-biology',
    surfaceClassName: 'bg-biology/10',
    status: 'Planned',
  },
];

const plannedLabs = [
  { name: 'Projectile Motion Lab', discipline: 'Physics', icon: Target },
  { name: 'Double Pendulum Lab', discipline: 'Physics', icon: Waves },
  { name: 'Wave Lab', discipline: 'Physics', icon: Waves },
  { name: 'Spring Lab', discipline: 'Physics', icon: Waves },
  { name: 'Molecular Builder', discipline: 'Chemistry', icon: Beaker },
  { name: 'Reaction Lab', discipline: 'Chemistry', icon: Beaker },
  { name: 'Cell Explorer', discipline: 'Biology', icon: Microscope },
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
              Explore the simulation that is available today, then see what is planned for future releases.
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
              <p>The Pendulum Lab connects controls to a scientific model, then turns the model output into visible motion and measurable results.</p>
              <Separator />
              <div className="space-y-3">
                <div className="flex gap-3"><span className="font-mono text-primary">01</span><span>Change one variable at a time.</span></div>
                <div className="flex gap-3"><span className="font-mono text-primary">02</span><span>Observe the system respond in real time.</span></div>
                <div className="flex gap-3"><span className="font-mono text-primary">03</span><span>Use measurements to explain what happened.</span></div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Planned labs</p>
            <h2 className="text-xl font-semibold sm:text-2xl">More simulations are in development</h2>
            <p className="mt-1 text-sm text-muted-foreground">These labs are part of the roadmap and are not available in the current public release.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {plannedLabs.map((lab) => {
              const Icon = lab.icon;
              return (
                <Card key={lab.name} className="border-dashed">
                  <CardContent className="flex h-full items-start gap-4 p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{lab.name}</h3>
                        <Badge variant="outline" className="text-xs">Planned</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{lab.discipline}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Explore by discipline</p>
            <h2 className="text-xl font-semibold sm:text-2xl">A growing collection of virtual labs</h2>
            <p className="mt-1 text-sm text-muted-foreground">The Pendulum Lab is live today; new systems will use the same measurement-first approach.</p>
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
