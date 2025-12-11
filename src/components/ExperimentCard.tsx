import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, Eye, Heart, Bookmark } from 'lucide-react';
import { Experiment } from '@/types/experiment';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface ExperimentCardProps {
  experiment: Experiment;
  onDelete: (id: string) => void;
  onView: (experiment: Experiment) => void;
  onToggleFavorite?: (id: string) => void;
  onToggleBookmark?: (id: string) => void;
}

const categoryColors = {
  biology: 'hsl(var(--biology))',
  chemistry: 'hsl(var(--chemistry))',
  physics: 'hsl(var(--physics))'
};

export function ExperimentCard({ 
  experiment, 
  onDelete, 
  onView, 
  onToggleFavorite,
  onToggleBookmark 
}: ExperimentCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow group">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <CardTitle className="text-xl">{experiment.title}</CardTitle>
              {experiment.isFavorite && (
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
              )}
              {experiment.isBookmarked && (
                <Bookmark className="w-4 h-4 fill-primary text-primary" />
              )}
            </div>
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
          <div className="flex gap-1">
            {onToggleFavorite && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onToggleFavorite(experiment.id)}
                className={cn(
                  "hover:text-red-500",
                  experiment.isFavorite && "text-red-500"
                )}
              >
                <Heart className={cn("w-4 h-4", experiment.isFavorite && "fill-current")} />
              </Button>
            )}
            {onToggleBookmark && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onToggleBookmark(experiment.id)}
                className={cn(
                  "hover:text-primary",
                  experiment.isBookmarked && "text-primary"
                )}
              >
                <Bookmark className={cn("w-4 h-4", experiment.isBookmarked && "fill-current")} />
              </Button>
            )}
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
