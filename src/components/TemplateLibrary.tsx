import { useState } from 'react';
import { ExperimentCategory } from '@/types/experiment';
import { ExperimentTemplate, getTemplatesByCategory } from '@/lib/experimentTemplates';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { BookOpen, Clock, Users, Target, CheckCircle2, AlertCircle, Beaker } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TemplateLibraryProps {
  onSelectTemplate: (template: ExperimentTemplate) => void;
  onBack: () => void;
}

export function TemplateLibrary({ onSelectTemplate, onBack }: TemplateLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExperimentCategory>('chemistry');
  const [selectedTemplate, setSelectedTemplate] = useState<ExperimentTemplate | null>(null);
  
  const templates = getTemplatesByCategory(selectedCategory);

  const difficultyColors = {
    beginner: 'bg-green-500/10 text-green-700 dark:text-green-400',
    intermediate: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400',
    advanced: 'bg-red-500/10 text-red-700 dark:text-red-400'
  };

  const safetyColors = {
    safe: 'text-green-600 dark:text-green-400',
    caution: 'text-yellow-600 dark:text-yellow-400',
    dangerous: 'text-red-600 dark:text-red-400'
  };

  const handleUseTemplate = (template: ExperimentTemplate) => {
    onSelectTemplate(template);
  };

  if (selectedTemplate) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setSelectedTemplate(null)}>
            ← Back to Templates
          </Button>
          <Button onClick={() => handleUseTemplate(selectedTemplate)}>
            Use This Template
          </Button>
        </div>

        <Card className="border-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-3xl">{selectedTemplate.title}</CardTitle>
                <CardDescription className="text-base">{selectedTemplate.description}</CardDescription>
              </div>
              <Badge className={difficultyColors[selectedTemplate.difficulty]}>
                {selectedTemplate.difficulty}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{selectedTemplate.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{selectedTemplate.ageRange}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${safetyColors[selectedTemplate.preValidation.safetyLevel]}`} />
                <span className="text-sm capitalize">{selectedTemplate.preValidation.safetyLevel}</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Accuracy: {selectedTemplate.preValidation.scientificAccuracy}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Learning Objectives */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Learning Objectives
              </h3>
              <ul className="space-y-2">
                {selectedTemplate.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <span className="text-sm">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Beaker className="w-5 h-5" />
                Materials Required
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {selectedTemplate.materials.map((material, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm bg-muted/50 rounded-md p-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {material}
                  </div>
                ))}
              </div>
            </div>

            {/* Procedure */}
            <div>
              <h3 className="font-semibold mb-3">Procedure</h3>
              <div className="space-y-3">
                {selectedTemplate.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-sm pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Results */}
            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Expected Results</h3>
              <p className="text-sm">{selectedTemplate.expectedResults}</p>
            </div>

            {/* Formulas */}
            {selectedTemplate.formulas && selectedTemplate.formulas.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Key Formulas</h3>
                <div className="space-y-2">
                  {selectedTemplate.formulas.map((formula, idx) => (
                    <div key={idx} className="font-mono text-sm bg-muted/50 rounded-md p-3">
                      {formula}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Safety Notes */}
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <h3 className="font-semibold mb-2 flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
                <AlertCircle className="w-5 h-5" />
                Safety Notes
              </h3>
              <p className="text-sm">{selectedTemplate.safetyNotes}</p>
            </div>

            {/* AI Validation Summary */}
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-3">Pre-Validation Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">Feasibility: {selectedTemplate.preValidation.isFeasible ? 'Confirmed' : 'Review Needed'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">Scientific Accuracy: {selectedTemplate.preValidation.scientificAccuracy}%</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className={`w-4 h-4 ${safetyColors[selectedTemplate.preValidation.safetyLevel]}`} />
                    <span className="text-sm font-medium capitalize">Safety Level: {selectedTemplate.preValidation.safetyLevel}</span>
                  </div>
                </div>
              </div>
            </div>

            <Button className="w-full" size="lg" onClick={() => handleUseTemplate(selectedTemplate)}>
              Use This Template & Customize
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Experiment Template Library</h2>
          <p className="text-muted-foreground">
            Pre-validated, classroom-ready experiments you can customize
          </p>
        </div>
        <Button variant="ghost" onClick={onBack}>
          ← Back
        </Button>
      </div>

      <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as ExperimentCategory)}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="chemistry">Chemistry</TabsTrigger>
          <TabsTrigger value="physics">Physics</TabsTrigger>
          <TabsTrigger value="biology">Biology</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="space-y-4 mt-6">
          <ScrollArea className="h-[600px] pr-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template) => (
                <Card 
                  key={template.id} 
                  className="hover:border-primary/50 transition-colors cursor-pointer group"
                  onClick={() => setSelectedTemplate(template)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge className={difficultyColors[template.difficulty]}>
                        {template.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span className="text-xs text-muted-foreground">{template.preValidation.scientificAccuracy}%</span>
                      </div>
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {template.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {template.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {template.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {template.ageRange}
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertCircle className={`w-3 h-3 ${safetyColors[template.preValidation.safetyLevel]}`} />
                        {template.preValidation.safetyLevel}
                      </div>
                    </div>
                    <div className="pt-2">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                        <span className="text-xs font-medium text-muted-foreground">
                          Learning Objectives ({template.learningObjectives.length})
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {template.learningObjectives.slice(0, 2).map((obj, idx) => (
                          <li key={idx} className="text-xs text-muted-foreground line-clamp-1 flex items-start gap-1">
                            <span className="text-primary mt-0.5">•</span>
                            {obj}
                          </li>
                        ))}
                        {template.learningObjectives.length > 2 && (
                          <li className="text-xs text-muted-foreground">
                            +{template.learningObjectives.length - 2} more...
                          </li>
                        )}
                      </ul>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
