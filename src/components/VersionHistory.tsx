import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Experiment } from '@/types/experiment';
import { versionHistory, ExperimentVersion } from '@/lib/versionHistory';
import { Clock, RotateCcw, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface VersionHistoryProps {
  experiment: Experiment;
  onRevert: (experiment: Experiment) => void;
}

export const VersionHistory = ({ experiment, onRevert }: VersionHistoryProps) => {
  const [versions, setVersions] = useState<ExperimentVersion[]>([]);

  useEffect(() => {
    const loaded = versionHistory.getVersions(experiment.id);
    setVersions(loaded.reverse());
  }, [experiment.id]);

  const handleRevert = (version: ExperimentVersion) => {
    const reverted = versionHistory.revertToVersion(version.id, experiment.id);
    if (reverted) {
      onRevert(reverted);
      toast.success(`Reverted to version from ${format(version.timestamp, 'MMM d, yyyy h:mm a')}`);
    }
  };

  const handleClearHistory = () => {
    versionHistory.deleteVersionHistory(experiment.id);
    setVersions([]);
    toast.success('Version history cleared');
  };

  if (versions.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No version history yet</p>
        <p className="text-sm mt-2">Changes will be saved automatically when you edit this experiment</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Version History ({versions.length})
        </h3>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Clear Version History?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete all saved versions of this experiment. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleClearHistory}>Clear All</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <ScrollArea className="h-[300px]">
        <div className="space-y-2">
          {versions.map((version, index) => (
            <div
              key={version.id}
              className="flex items-center justify-between p-3 bg-muted rounded-lg"
            >
              <div>
                <p className="font-medium text-sm">
                  {index === 0 ? 'Current Version' : version.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {format(version.timestamp, 'MMM d, yyyy h:mm a')}
                </p>
              </div>
              {index !== 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleRevert(version)}
                >
                  <RotateCcw className="w-3 h-3 mr-2" />
                  Revert
                </Button>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};
