import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Trash2, Eye, Heart, Bookmark, Download, Share2, FileJson, FileText, MoreVertical, Link, Copy, GitCompare } from 'lucide-react';
import { Experiment } from '@/types/experiment';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { exportToJSON, exportToPDF, generateShareableLink } from '@/lib/exportUtils';
import { toast } from 'sonner';

interface ExperimentCardProps {
  experiment: Experiment;
  onDelete: (id: string) => void;
  onView: (experiment: Experiment) => void;
  onToggleFavorite?: (id: string) => void;
  onToggleBookmark?: (id: string) => void;
  onDuplicate?: (experiment: Experiment) => void;
  onAddToCompare?: (experiment: Experiment) => void;
  isInCompare?: boolean;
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
  onToggleBookmark,
  onDuplicate,
  onAddToCompare,
  isInCompare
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
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onView(experiment)}>
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </DropdownMenuItem>
                {onDuplicate && (
                  <DropdownMenuItem onClick={() => onDuplicate(experiment)}>
                    <Copy className="w-4 h-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                )}
                {onAddToCompare && (
                  <DropdownMenuItem onClick={() => onAddToCompare(experiment)}>
                    <GitCompare className="w-4 h-4 mr-2" />
                    {isInCompare ? 'Remove from Compare' : 'Add to Compare'}
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => exportToPDF(experiment)}>
                  <FileText className="w-4 h-4 mr-2" />
                  Export as PDF
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => {
                    const link = generateShareableLink(experiment);
                    navigator.clipboard.writeText(link);
                    toast.success('Share link copied to clipboard!');
                  }}
                >
                  <Link className="w-4 h-4 mr-2" />
                  Copy Share Link
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => onDelete(experiment.id)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onView(experiment)}
            >
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
