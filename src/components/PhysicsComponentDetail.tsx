import { PhysicsComponent } from '@/types/physicsComponent';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { X } from 'lucide-react';
import { useState } from 'react';

interface PhysicsComponentDetailProps {
  component: PhysicsComponent;
  onClose: () => void;
  onAddToExperiment?: () => void;
}

export function PhysicsComponentDetail({ component, onClose, onAddToExperiment }: PhysicsComponentDetailProps) {
  const [propertyValues, setPropertyValues] = useState<Record<string, number>>(
    component.properties.reduce((acc, prop) => ({
      ...acc,
      [prop.name]: prop.defaultValue
    }), {})
  );

  const handlePropertyChange = (propertyName: string, value: number) => {
    setPropertyValues(prev => ({
      ...prev,
      [propertyName]: value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                {component.name}
                {component.symbol && (
                  <Badge variant="outline" className="text-lg">
                    {component.symbol}
                  </Badge>
                )}
              </CardTitle>
              <CardDescription className="mt-2">
                <Badge>{component.category}</Badge>
                {component.units && (
                  <Badge variant="secondary" className="ml-2">
                    {component.units}
                  </Badge>
                )}
              </CardDescription>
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

          <div>
            <h3 className="font-semibold mb-3">Adjustable Properties</h3>
            <div className="space-y-4">
              {component.properties.map((prop) => (
                <div key={prop.name} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{prop.name}</span>
                    <Badge variant="outline">
                      {propertyValues[prop.name]?.toFixed(2)} {prop.unit}
                    </Badge>
                  </div>
                  <Slider
                    value={[propertyValues[prop.name] || prop.defaultValue]}
                    min={prop.min}
                    max={prop.max}
                    step={prop.step}
                    onValueChange={([value]) => handlePropertyChange(prop.name, value)}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{prop.min} {prop.unit}</span>
                    <span>{prop.max} {prop.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {component.formulas.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Key Formulas</h3>
              <div className="space-y-2">
                {component.formulas.map((formula, index) => (
                  <div key={index} className="bg-muted p-3 rounded-lg font-mono text-sm">
                    {formula}
                  </div>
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
