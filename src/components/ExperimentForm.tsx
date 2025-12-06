import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, X, Lightbulb, Atom } from 'lucide-react';
import { ExperimentCategory, Experiment } from '@/types/experiment';
import { getRandomSuggestion } from '@/lib/suggestions';
import { ExperimentTemplate } from '@/lib/experimentTemplates';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PeriodicTable } from './PeriodicTable';
import { Element } from '@/types/element';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { PhysicsComponentSelector } from './PhysicsComponentSelector';
import { PhysicsComponent } from '@/types/physicsComponent';
import { PhysicsComponentDetail } from './PhysicsComponentDetail';
import { BiologyComponentSelector } from './BiologyComponentSelector';
import { BiologyComponent } from '@/types/biologyComponent';
import { BiologyComponentDetail } from './BiologyComponentDetail';
import { RateLimitNotice } from './RateLimitNotice';
import { useAuth } from '@/contexts/AuthContext';

interface ExperimentFormProps {
  category: ExperimentCategory;
  onSubmit: (experiment: Omit<Experiment, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
  initialData?: ExperimentTemplate;
}

export function ExperimentForm({ category, onSubmit, onCancel, initialData }: ExperimentFormProps) {
  const { toast } = useToast();
  const { session } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [materials, setMaterials] = useState<string[]>(['']);
  const [steps, setSteps] = useState<string[]>(['']);
  const [expectedResults, setExpectedResults] = useState('');
  const [safetyNotes, setSafetyNotes] = useState('');
  const [formulas, setFormulas] = useState<string[]>([]);
  const [selectedElements, setSelectedElements] = useState<Element[]>([]);
  const [showPeriodicTable, setShowPeriodicTable] = useState(false);
  const [selectedPhysicsComponents, setSelectedPhysicsComponents] = useState<PhysicsComponent[]>([]);
  const [showPhysicsSelector, setShowPhysicsSelector] = useState(false);
  const [detailPhysicsComponent, setDetailPhysicsComponent] = useState<PhysicsComponent | null>(null);
  const [selectedBiologyComponents, setSelectedBiologyComponents] = useState<BiologyComponent[]>([]);
  const [showBiologySelector, setShowBiologySelector] = useState(false);
  const [detailBiologyComponent, setDetailBiologyComponent] = useState<BiologyComponent | null>(null);
  const [rateLimitRetryAfter, setRateLimitRetryAfter] = useState<number | null>(null);

  // Load template data if provided
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description);
      setMaterials(initialData.materials);
      setSteps(initialData.steps);
      setExpectedResults(initialData.expectedResults);
      setSafetyNotes(initialData.safetyNotes);
      setFormulas(initialData.formulas || []);
      toast({
        title: "Template Loaded",
        description: "You can now customize this pre-validated experiment",
      });
    }
  }, [initialData]);

  const addMaterial = () => setMaterials([...materials, '']);
  const removeMaterial = (index: number) => setMaterials(materials.filter((_, i) => i !== index));
  const updateMaterial = (index: number, value: string) => {
    const updated = [...materials];
    updated[index] = value;
    setMaterials(updated);
  };

  const addStep = () => setSteps([...steps, '']);
  const removeStep = (index: number) => setSteps(steps.filter((_, i) => i !== index));
  const updateStep = (index: number, value: string) => {
    const updated = [...steps];
    updated[index] = value;
    setSteps(updated);
  };

  const addFormula = () => setFormulas([...formulas, '']);
  const removeFormula = (index: number) => setFormulas(formulas.filter((_, i) => i !== index));
  const updateFormula = (index: number, value: string) => {
    const updated = [...formulas];
    updated[index] = value;
    setFormulas(updated);
  };

  const handleElementSelect = (element: Element) => {
    // Add element to materials if not already there
    if (!materials.some(m => m.toLowerCase().includes(element.name.toLowerCase()))) {
      const elementMaterial = `${element.name} (${element.symbol})`;
      setMaterials([...materials.filter(m => m.trim()), elementMaterial, '']);
    }
    // Add to selected elements
    if (!selectedElements.some(e => e.symbol === element.symbol)) {
      setSelectedElements([...selectedElements, element]);
    }
  };

  const handlePhysicsComponentSelect = (component: PhysicsComponent) => {
    const isAlreadySelected = selectedPhysicsComponents.some(c => c.id === component.id);
    
    if (!isAlreadySelected) {
      setSelectedPhysicsComponents([...selectedPhysicsComponents, component]);
      // Add to materials if not already there
      if (!materials.some(m => m.toLowerCase().includes(component.name.toLowerCase()))) {
        const componentMaterial = component.units 
          ? `${component.name} (${component.units})`
          : component.name;
        setMaterials([...materials.filter(m => m.trim()), componentMaterial, '']);
      }
    }
  };

  const handleBiologyComponentSelect = (component: BiologyComponent) => {
    const isAlreadySelected = selectedBiologyComponents.some(c => c.id === component.id);
    
    if (!isAlreadySelected) {
      setSelectedBiologyComponents([...selectedBiologyComponents, component]);
      // Add to materials if not already there
      if (!materials.some(m => m.toLowerCase().includes(component.name.toLowerCase()))) {
        setMaterials([...materials.filter(m => m.trim()), component.name, '']);
      }
    }
  };

  const loadSuggestion = () => {
    const suggestion = getRandomSuggestion(category);
    setTitle(suggestion.title);
    setDescription(suggestion.description);
    setMaterials(suggestion.materials);
    setSteps(suggestion.steps);
    setExpectedResults(suggestion.expectedResults);
    setSafetyNotes(suggestion.safetyNotes || '');
    setFormulas(suggestion.formulas || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !materials.some(m => m.trim()) || !steps.some(s => s.trim()) || !expectedResults) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // Show validation in progress
    toast({
      title: "Validating Experiment",
      description: "Our AI is analyzing your experiment design...",
    });

    try {
      // Call AI validation with auth header
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/validate-experiment`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title,
          category,
          description,
          materials: materials.filter(m => m.trim()),
          steps: steps.filter(s => s.trim()),
          expectedResults,
          formulas: formulas.filter(f => f.trim())
        })
      });

      // Handle rate limiting
      if (response.status === 429) {
        const data = await response.json();
        setRateLimitRetryAfter(data.retryAfter || 60);
        return;
      }

      if (!response.ok) {
        throw new Error('Validation failed');
      }

      const { validation } = await response.json();

      onSubmit({
        title,
        category,
        description,
        materials: materials.filter(m => m.trim()),
        steps: steps.filter(s => s.trim()),
        expectedResults,
        safetyNotes: safetyNotes || undefined,
        formulas: formulas.filter(f => f.trim()).length > 0 ? formulas.filter(f => f.trim()) : undefined,
        validation
      });
      
      toast({
        title: validation.isFeasible ? "Experiment Validated ✓" : "Experiment Needs Revision",
        description: validation.isFeasible 
          ? `Scientific Accuracy: ${validation.scientificAccuracy}%`
          : "Please review AI suggestions for corrections",
      });
      
      // Reset form
      setTitle('');
      setDescription('');
      setMaterials(['']);
      setSteps(['']);
      setExpectedResults('');
      setSafetyNotes('');
      setFormulas(['']);
    } catch (error) {
      console.error('Validation error:', error);
      toast({
        title: "Validation Error",
        description: "Could not validate experiment. Saving without validation.",
        variant: "destructive"
      });
      
      // Save without validation
      onSubmit({
        title,
        category,
        description,
        materials: materials.filter(m => m.trim()),
        steps: steps.filter(s => s.trim()),
        expectedResults,
        safetyNotes: safetyNotes || undefined,
        formulas: formulas.filter(f => f.trim()).length > 0 ? formulas.filter(f => f.trim()) : undefined
      });
    }
  };

  const isValid = title && description && materials.some(m => m.trim()) && steps.some(s => s.trim()) && expectedResults;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {rateLimitRetryAfter && (
        <RateLimitNotice 
          retryAfter={rateLimitRetryAfter} 
          onExpire={() => setRateLimitRetryAfter(null)} 
        />
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold">
            {initialData ? 'Customize Template' : 'Create'} {category} experiment
          </h2>
          <Badge variant="outline" className="capitalize">{category}</Badge>
          {initialData && (
            <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">
              Pre-Validated
            </Badge>
          )}
        </div>
        {!initialData && (
          <Button type="button" variant="outline" size="sm" onClick={loadSuggestion}>
            <Lightbulb className="w-4 h-4 mr-2" />
            Get Suggestion
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="title">Experiment Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Plant Growth with Different Light Sources"
              required
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe what this experiment investigates..."
              rows={3}
              required
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Materials Needed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {category === 'chemistry' && (
            <Collapsible open={showPeriodicTable} onOpenChange={setShowPeriodicTable}>
              <CollapsibleTrigger asChild>
                <Button type="button" variant="outline" className="w-full mb-3">
                  <Atom className="w-4 h-4 mr-2" />
                  {showPeriodicTable ? 'Hide' : 'Show'} Periodic Table
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-3">
                <div className="p-4 border rounded-lg bg-muted/50">
                  <PeriodicTable 
                    onSelectElement={handleElementSelect}
                    selectedElements={selectedElements}
                  />
                </div>
                {selectedElements.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-muted-foreground">Selected:</span>
                    {selectedElements.map((el) => (
                      <Badge key={el.symbol} variant="secondary">
                        {el.name} ({el.symbol})
                      </Badge>
                    ))}
                  </div>
                )}
              </CollapsibleContent>
            </Collapsible>
          )}

          {category === 'physics' && (
            <Collapsible open={showPhysicsSelector} onOpenChange={setShowPhysicsSelector}>
              <CollapsibleTrigger asChild>
                <Button type="button" variant="outline" className="w-full mb-3">
                  <Atom className="w-4 h-4 mr-2" />
                  {showPhysicsSelector ? 'Hide' : 'Show'} Physics Components
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-3">
                <div className="p-4 border rounded-lg bg-muted/50">
                  <PhysicsComponentSelector 
                    onSelectComponent={handlePhysicsComponentSelect}
                    selectedComponents={selectedPhysicsComponents}
                  />
                </div>
                {selectedPhysicsComponents.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-muted-foreground">Selected:</span>
                    {selectedPhysicsComponents.map((comp) => (
                      <Badge 
                        key={comp.id} 
                        variant="secondary"
                        className="cursor-pointer hover:bg-primary/20"
                        onClick={() => setDetailPhysicsComponent(comp)}
                      >
                        {comp.name} {comp.symbol && `(${comp.symbol})`}
                      </Badge>
                    ))}
                  </div>
                )}
              </CollapsibleContent>
            </Collapsible>
          )}

          {category === 'biology' && (
            <Collapsible open={showBiologySelector} onOpenChange={setShowBiologySelector}>
              <CollapsibleTrigger asChild>
                <Button type="button" variant="outline" className="w-full mb-3">
                  <Atom className="w-4 h-4 mr-2" />
                  {showBiologySelector ? 'Hide' : 'Show'} Biology Components
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-3">
                <div className="p-4 border rounded-lg bg-muted/50">
                  <BiologyComponentSelector 
                    onSelectComponent={handleBiologyComponentSelect}
                    selectedComponents={selectedBiologyComponents}
                  />
                </div>
                {selectedBiologyComponents.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-muted-foreground">Selected:</span>
                    {selectedBiologyComponents.map((comp) => (
                      <Badge 
                        key={comp.id} 
                        variant="secondary"
                        className="cursor-pointer hover:bg-primary/20"
                        onClick={() => setDetailBiologyComponent(comp)}
                      >
                        {comp.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </CollapsibleContent>
            </Collapsible>
          )}
          
          {materials.map((material, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={material}
                onChange={(e) => updateMaterial(index, e.target.value)}
                placeholder={`Material ${index + 1}`}
              />
              {materials.length > 1 && (
                <Button type="button" variant="ghost" size="icon" onClick={() => removeMaterial(index)}>
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addMaterial}>
            <Plus className="w-4 h-4 mr-2" />
            Add Material
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Procedure Steps</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex items-center justify-center w-8 h-10 rounded-md bg-muted text-sm font-semibold">
                {index + 1}
              </div>
              <Textarea
                value={step}
                onChange={(e) => updateStep(index, e.target.value)}
                placeholder={`Step ${index + 1}...`}
                rows={2}
              />
              {steps.length > 1 && (
                <Button type="button" variant="ghost" size="icon" onClick={() => removeStep(index)}>
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addStep}>
            <Plus className="w-4 h-4 mr-2" />
            Add Step
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Formulas & Calculations (Optional)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground mb-3">
            Add any formulas or calculations needed for your experiment
          </p>
          {formulas.length > 0 ? (
            formulas.map((formula, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={formula}
                  onChange={(e) => updateFormula(index, e.target.value)}
                  placeholder="e.g., F = ma or pH = -log[H+]"
                  className="font-mono"
                />
                <Button type="button" variant="ghost" size="icon" onClick={() => removeFormula(index)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))
          ) : null}
          <Button type="button" variant="outline" size="sm" onClick={addFormula}>
            <Plus className="w-4 h-4 mr-2" />
            Add Formula
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Results & Safety</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="results">Expected Results</Label>
            <Textarea
              id="results"
              value={expectedResults}
              onChange={(e) => setExpectedResults(e.target.value)}
              placeholder="What should happen when you perform this experiment?"
              rows={3}
              required
            />
          </div>
          <div>
            <Label htmlFor="safety">Safety Notes (Optional)</Label>
            <Textarea
              id="safety"
              value={safetyNotes}
              onChange={(e) => setSafetyNotes(e.target.value)}
              placeholder="Any safety precautions or warnings..."
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!isValid}>
          Create Experiment
        </Button>
      </div>

      {detailPhysicsComponent && (
        <PhysicsComponentDetail
          component={detailPhysicsComponent}
          onClose={() => setDetailPhysicsComponent(null)}
          onAddToExperiment={() => {
            handlePhysicsComponentSelect(detailPhysicsComponent);
            setDetailPhysicsComponent(null);
          }}
        />
      )}

      {detailBiologyComponent && (
        <BiologyComponentDetail
          component={detailBiologyComponent}
          onClose={() => setDetailBiologyComponent(null)}
          onAddToExperiment={() => {
            handleBiologyComponentSelect(detailBiologyComponent);
            setDetailBiologyComponent(null);
          }}
        />
      )}
    </form>
  );
}
