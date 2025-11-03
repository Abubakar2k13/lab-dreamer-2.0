import { BiologyComponent } from '@/types/biologyComponent';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface BiologyComponentDetailProps {
  component: BiologyComponent;
  onClose: () => void;
  onAddToExperiment?: () => void;
}

export function BiologyComponentDetail({ component, onClose, onAddToExperiment }: BiologyComponentDetailProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{component.name}</CardTitle>
              {component.scientificName && (
                <CardDescription className="text-lg italic mt-1">
                  {component.scientificName}
                </CardDescription>
              )}
              <div className="mt-2">
                <Badge>{component.category}</Badge>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">{component.description}</p>
          </div>

          {component.characteristics.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Key Characteristics</h3>
              <ul className="list-disc list-inside space-y-1">
                {component.characteristics.map((char, index) => (
                  <li key={index} className="text-muted-foreground">{char}</li>
                ))}
              </ul>
            </div>
          )}

          {component.relatedProcesses.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Related Processes</h3>
              <div className="flex flex-wrap gap-2">
                {component.relatedProcesses.map((process, index) => (
                  <Badge key={index} variant="outline">
                    {process}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {component.applications.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Applications</h3>
              <div className="flex flex-wrap gap-2">
                {component.applications.map((app, index) => (
                  <Badge key={index} variant="secondary">
                    {app}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {onAddToExperiment && (
            <Button onClick={onAddToExperiment} className="w-full">
              Add to Experiment
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
