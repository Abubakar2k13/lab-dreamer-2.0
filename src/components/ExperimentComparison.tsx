import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Beaker, Microscope, Atom, ArrowRight, Minus } from 'lucide-react';
import { Experiment } from '@/types/experiment';
import { format } from 'date-fns';

interface ExperimentComparisonProps {
  experiments: Experiment[];
  onRemove: (id: string) => void;
  onClose: () => void;
}

const categoryIcons = {
  biology: Microscope,
  chemistry: Beaker,
  physics: Atom
};

const categoryColors = {
  biology: 'hsl(var(--biology))',
  chemistry: 'hsl(var(--chemistry))',
  physics: 'hsl(var(--physics))'
};

export function ExperimentComparison({ experiments, onRemove, onClose }: ExperimentComparisonProps) {
  if (experiments.length === 0) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 overflow-hidden">
      <div className="container h-full py-8 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Compare Experiments</h2>
            <p className="text-muted-foreground">
              Comparing {experiments.length} experiment{experiments.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="flex gap-4 pb-4" style={{ minWidth: 'max-content' }}>
            {experiments.map((experiment) => {
              const Icon = categoryIcons[experiment.category];
              const color = categoryColors[experiment.category];

              return (
                <Card key={experiment.id} className="w-80 flex-shrink-0">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${color}20` }}
                        >
                          <Icon className="w-4 h-4" style={{ color }} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{experiment.title}</CardTitle>
                          <Badge 
                            variant="outline" 
                            className="mt-1"
                            style={{ borderColor: color, color }}
                          >
                            {experiment.category}
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-6 w-6"
                        onClick={() => onRemove(experiment.id)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold mb-1">Description</h4>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {experiment.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Materials ({experiment.materials.length})</h4>
                      <div className="space-y-1">
                        {experiment.materials.slice(0, 5).map((material, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <div className="w-1 h-1 rounded-full bg-primary" />
                            <span className="text-muted-foreground">{material}</span>
                          </div>
                        ))}
                        {experiment.materials.length > 5 && (
                          <p className="text-xs text-muted-foreground">
                            +{experiment.materials.length - 5} more
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-2">Steps ({experiment.steps.length})</h4>
                      <div className="space-y-1">
                        {experiment.steps.slice(0, 3).map((step, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs">
                            <span className="font-semibold text-primary">{idx + 1}.</span>
                            <span className="text-muted-foreground line-clamp-2">{step}</span>
                          </div>
                        ))}
                        {experiment.steps.length > 3 && (
                          <p className="text-xs text-muted-foreground">
                            +{experiment.steps.length - 3} more steps
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold mb-1">Expected Results</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {experiment.expectedResults}
                      </p>
                    </div>

                    {experiment.formulas && experiment.formulas.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold mb-1">Formulas</h4>
                        <div className="space-y-1">
                          {experiment.formulas.slice(0, 2).map((formula, idx) => (
                            <code key={idx} className="text-xs font-mono block text-muted-foreground">
                              {formula}
                            </code>
                          ))}
                        </div>
                      </div>
                    )}

                    {experiment.safetyNotes && (
                      <div className="bg-destructive/10 rounded p-2">
                        <h4 className="text-xs font-semibold text-destructive mb-1">Safety</h4>
                        <p className="text-xs text-destructive/80 line-clamp-2">
                          {experiment.safetyNotes}
                        </p>
                      </div>
                    )}

                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground">
                        Created {format(experiment.createdAt, 'MMM d, yyyy')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </ScrollArea>

        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Close Comparison</Button>
        </div>
      </div>
    </div>
  );
}
