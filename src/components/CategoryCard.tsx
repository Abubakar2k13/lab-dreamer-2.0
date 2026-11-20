import { ArrowUpRight, Atom, Beaker, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ExperimentCategory } from '@/types/experiment';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  category: ExperimentCategory;
  onClick: () => void;
}

const categoryConfig = {
  biology: {
    icon: Microscope,
    label: 'Biology',
    description: 'Living organisms, cells, genetics',
    color: 'biology',
  },
  chemistry: {
    icon: Beaker,
    label: 'Chemistry',
    description: 'Reactions, compounds, elements',
    color: 'chemistry',
  },
  physics: {
    icon: Atom,
    label: 'Physics',
    description: 'Forces, energy, motion',
    color: 'physics',
  },
};

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <Button
      type="button"
      variant="outline"
      className="group h-full min-h-52 w-full flex-col items-stretch justify-between gap-6 whitespace-normal rounded-lg border-border bg-card p-6 text-left transition-all hover:border-primary/50 hover:bg-accent/40 hover:shadow-md"
      onClick={onClick}
    >
      <span className={cn('flex h-12 w-12 items-center justify-center rounded-md', `bg-${config.color}/10`)}>
        <Icon className={cn('h-6 w-6', `text-${config.color}`)} />
      </span>
      <span className="block w-full">
        <span className="block text-xl font-semibold text-foreground">{config.label}</span>
        <span className="mt-2 block text-sm font-normal leading-relaxed text-muted-foreground">{config.description}</span>
      </span>
      <span className="flex w-full items-center justify-between text-sm font-medium text-primary">
        Start with {config.label}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Button>
  );
}
