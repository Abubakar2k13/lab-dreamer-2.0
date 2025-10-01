import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, Eye } from 'lucide-react';
import { Experiment } from '@/types/experiment';
import { format } from 'date-fns';

interface ExperimentCardProps {
  experiment: Experiment;
  onDelete: (id: string) => void;
  onView: (experiment: Experiment) => void;
}

const categoryColors = {
  biology: 'hsl(var(--biology))',
  chemistry: 'hsl(var(--chemistry))',
  physics: 'hsl(var(--physics))'
};

export function ExperimentCard({ experiment, onDelete, onView }: ExperimentCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{experiment.title}</CardTitle>
            <CardDescription className="line-clamp-2">{experiment.description}</CardDescription>
          </div>
          <Badge 
            style={{ 
              backgroundColor: `${categoryColors[experiment.category]}20`,
              color: categoryColors[experiment.category],
              borderColor: categoryColors[experiment.category]
            }}
            className="border"
          >
            {experiment.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Created {format(experiment.createdAt, 'MMM d, yyyy')}
          </p>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onView(experiment)}
            >
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
            <Button 
              variant="destructive" 
              size="sm"
              onClick={() => onDelete(experiment.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
