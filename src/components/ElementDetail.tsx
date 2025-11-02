import { Element, categoryNames } from '@/types/element';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { X, Plus, Atom } from 'lucide-react';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface ElementDetailProps {
  element: Element;
  onClose: () => void;
  onAddToExperiment?: (element: Element) => void;
}

export const ElementDetail = ({ element, onClose, onAddToExperiment }: ElementDetailProps) => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-24 h-24 rounded-xl flex flex-col items-center justify-center border-4"
                style={{
                  backgroundColor: element.color + '30',
                  borderColor: element.color,
                }}
              >
                <div className="text-sm text-muted-foreground">{element.number}</div>
                <div className="text-3xl font-bold">{element.symbol}</div>
                <div className="text-xs">{element.atomicMass.toFixed(3)}</div>
              </div>
              <div>
                <CardTitle className="text-3xl">{element.name}</CardTitle>
                <CardDescription className="text-base mt-1">
                  {categoryNames[element.category]}
                </CardDescription>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">Group {element.group}</Badge>
                  <Badge variant="secondary">Period {element.period}</Badge>
                  <Badge variant="secondary">Block {element.block}</Badge>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">{element.description}</p>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Atom className="w-5 h-5" />
                Physical Properties
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Atomic Number:</dt>
                  <dd className="font-medium">{element.number}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Atomic Mass:</dt>
                  <dd className="font-medium">{element.atomicMass.toFixed(3)} u</dd>
                </div>
                {element.density && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Density:</dt>
                    <dd className="font-medium">{element.density} g/cm³</dd>
                  </div>
                )}
                {element.meltingPoint && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Melting Point:</dt>
                    <dd className="font-medium">{element.meltingPoint} K</dd>
                  </div>
                )}
                {element.boilingPoint && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Boiling Point:</dt>
                    <dd className="font-medium">{element.boilingPoint} K</dd>
                  </div>
                )}
              </dl>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Chemical Properties</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Electron Config:</dt>
                  <dd className="font-medium text-right">{element.electronConfiguration}</dd>
                </div>
                {element.electronegativity && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Electronegativity:</dt>
                    <dd className="font-medium">{element.electronegativity}</dd>
                  </div>
                )}
                {element.discoveryYear && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Discovered:</dt>
                    <dd className="font-medium">
                      {element.discoveryYear < 0
                        ? `${Math.abs(element.discoveryYear)} BCE`
                        : element.discoveryYear}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold mb-3">Common Uses</h3>
            <div className="flex flex-wrap gap-2">
              {element.uses.map((use, index) => (
                <Badge key={index} variant="outline">
                  {use}
                </Badge>
              ))}
            </div>
          </div>

          {onAddToExperiment && (
            <>
              <Separator />
              <Button onClick={() => onAddToExperiment(element)} className="w-full" size="lg">
                <Plus className="w-4 h-4 mr-2" />
                Add to Experiment
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
