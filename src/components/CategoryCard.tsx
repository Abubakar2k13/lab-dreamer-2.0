import { Beaker, Microscope, Atom } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ExperimentCategory } from '@/types/experiment';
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
    color: 'hsl(var(--biology))'
  },
  chemistry: {
    icon: Beaker,
    label: 'Chemistry',
    description: 'Reactions, compounds, elements',
    color: 'hsl(var(--chemistry))'
  },
  physics: {
    icon: Atom,
    label: 'Physics',
    description: 'Forces, energy, motion',
    color: 'hsl(var(--physics))'
  }
};

export function CategoryCard({ category, onClick }: CategoryCardProps) {
  const config = categoryConfig[category];
  const Icon = config.icon;

  return (
    <Card 
      className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl border-2"
      onClick={onClick}
      style={{ borderColor: config.color }}
    >
      <CardContent className="p-8 text-center">
        <div 
          className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${config.color}20` }}
        >
          <Icon className="w-10 h-10" style={{ color: config.color }} />
        </div>
        <h3 className="text-2xl font-bold mb-2">{config.label}</h3>
        <p className="text-muted-foreground">{config.description}</p>
      </CardContent>
    </Card>
  );
}
