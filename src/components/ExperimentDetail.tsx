import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { X, Beaker, Microscope, Atom, AlertTriangle, CheckCircle2, Download, Share2, FileJson, FileText, Link, StickyNote } from 'lucide-react';
import { Experiment } from '@/types/experiment';
import { ExperimentSimulation } from '@/components/ExperimentSimulation';
import { ExperimentNotes } from '@/components/ExperimentNotes';
import { format } from 'date-fns';
import { exportToJSON, exportToPDF, generateShareableLink } from '@/lib/exportUtils';
import { toast } from 'sonner';

interface ExperimentDetailProps {
  experiment: Experiment;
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

export function ExperimentDetail({ experiment, onClose }: ExperimentDetailProps) {
  const Icon = categoryIcons[experiment.category];
  const color = categoryColors[experiment.category];

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="container max-w-4xl py-8">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-3xl">{experiment.title}</CardTitle>
                    <Badge 
                      style={{ 
                        backgroundColor: `${color}20`,
                        color: color,
                        borderColor: color
                      }}
                      className="border"
                    >
                      {experiment.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Created on {format(experiment.createdAt, 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="simulation" className="space-y-6">
              <TabsList className="grid w-full max-w-lg grid-cols-3">
                <TabsTrigger value="simulation">Live Demo</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="notes">
                  <StickyNote className="w-4 h-4 mr-2" />
                  Notes
                </TabsTrigger>
              </TabsList>

              <TabsContent value="simulation" className="space-y-4">
                <ExperimentSimulation experiment={experiment} />
              </TabsContent>

              <TabsContent value="details" className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">{experiment.description}</p>
                </div>

                <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-4">Materials Needed</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {experiment.materials.map((material, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {material}
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-lg font-semibold mb-4">Procedure</h3>
              <div className="space-y-4">
                {experiment.steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center font-semibold flex-shrink-0"
                      style={{ backgroundColor: `${color}20`, color }}
                    >
                      {index + 1}
                    </div>
                    <p className="text-sm leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <h3 className="text-lg font-semibold">Expected Results</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pl-7">
                {experiment.expectedResults}
              </p>
            </div>

                {experiment.formulas && experiment.formulas.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Formulas</h3>
                      <div className="space-y-2">
                        {experiment.formulas.map((formula, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <code className="text-sm font-mono">{formula}</code>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {experiment.safetyNotes && (
                  <>
                    <Separator />
                    <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                        <h3 className="text-lg font-semibold text-destructive">Safety Notes</h3>
                      </div>
                      <p className="text-sm text-destructive/90 leading-relaxed pl-7">
                        {experiment.safetyNotes}
                      </p>
                    </div>
                  </>
                )}
              </TabsContent>

              <TabsContent value="notes">
                <ExperimentNotes experimentId={experiment.id} />
              </TabsContent>
            </Tabs>

            <div className="flex flex-wrap gap-2 justify-end pt-4">
              <Button 
                variant="outline" 
                onClick={() => exportToJSON(experiment)}
              >
                <FileJson className="w-4 h-4 mr-2" />
                Export JSON
              </Button>
              <Button 
                variant="outline" 
                onClick={() => exportToPDF(experiment)}
              >
                <FileText className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  const link = generateShareableLink(experiment);
                  navigator.clipboard.writeText(link);
                  toast.success('Share link copied to clipboard!');
                }}
              >
                <Link className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button onClick={onClose}>Close</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
