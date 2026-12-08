import { useState, useEffect } from 'react';
import { ExperimentCategory } from '@/types/experiment';
import { ExperimentTemplate, getTemplatesByCategory } from '@/lib/experimentTemplates';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { BookOpen, Clock, Users, Target, CheckCircle2, AlertCircle, Beaker, Heart, Share2, Printer, Search, Filter, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { Json } from '@/integrations/supabase/types';
import type { ExperimentValidation } from '@/types/validation';
import { PrintTemplate } from './PrintTemplate';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface TemplateLibraryProps {
  onSelectTemplate: (template: ExperimentTemplate) => void;
  onBack: () => void;
}

export function TemplateLibrary({ onSelectTemplate, onBack }: TemplateLibraryProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<ExperimentCategory>('chemistry');
  const [selectedTemplate, setSelectedTemplate] = useState<ExperimentTemplate | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [savedTemplates, setSavedTemplates] = useState<ExperimentTemplate[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState<string | null>(null);
  
  const baseTemplates = getTemplatesByCategory(selectedCategory);
  
  useEffect(() => {
    if (user) {
      loadSavedTemplates();
    }
  }, [user]);

  const loadSavedTemplates = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('saved_templates')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        const templates: ExperimentTemplate[] = data.map(t => ({
          id: t.id,
          title: t.title,
          description: t.description,
          category: t.category as ExperimentCategory,
          difficulty: t.difficulty as 'beginner' | 'intermediate' | 'advanced',
          duration: t.duration,
          ageRange: t.age_range,
          learningObjectives: t.learning_objectives as string[],
          materials: t.materials as string[],
          steps: t.steps as string[],
          expectedResults: t.expected_results,
          formulas: t.formulas as string[],
          safetyNotes: t.safety_notes,
          preValidation: t.pre_validation as ExperimentValidation,
          isSaved: true,
          isShared: t.is_shared,
          shareToken: t.share_token
        }));
        setSavedTemplates(templates);
      }
    } catch (error) {
      console.error('Error loading saved templates:', error);
    }
  };

  const templates = showFavorites ? savedTemplates : baseTemplates;

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'all' || template.difficulty === difficultyFilter;
    const matchesCategory = showFavorites || template.category === selectedCategory;
    return matchesSearch && matchesDifficulty && matchesCategory;
  });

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

  const handleSaveTemplate = async (template: ExperimentTemplate) => {
    if (!user) {
      toast({
        title: 'Login Required',
        description: 'Please login to save templates',
        variant: 'destructive'
      });
      return;
    }

    try {
      const { error } = await supabase.from('saved_templates').insert({
        user_id: user.id,
        title: template.title,
        description: template.description,
        category: template.category,
        difficulty: template.difficulty,
        duration: template.duration,
        age_range: template.ageRange,
        learning_objectives: template.learningObjectives,
        materials: template.materials,
        steps: template.steps,
        expected_results: template.expectedResults,
        formulas: template.formulas,
        safety_notes: template.safetyNotes,
        pre_validation: template.preValidation as unknown as Json,
        is_shared: false
      });

      if (error) throw error;

      toast({
        title: 'Saved!',
        description: 'Template saved to your favorites'
      });
      loadSavedTemplates();
    } catch (error) {
      console.error('Error saving template:', error);
      toast({
        title: 'Error',
        description: 'Could not save template',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteTemplate = async (templateId: string) => {
    try {
      const { error } = await supabase
        .from('saved_templates')
        .delete()
        .eq('id', templateId)
        .eq('user_id', user?.id);

      if (error) throw error;

      toast({
        title: 'Deleted',
        description: 'Template removed from favorites'
      });
      loadSavedTemplates();
      if (selectedTemplate?.id === templateId) {
        setSelectedTemplate(null);
      }
    } catch (error) {
      console.error('Error deleting template:', error);
      toast({
        title: 'Error',
        description: 'Could not delete template',
        variant: 'destructive'
      });
    }
  };

  const handleShareTemplate = async (template: ExperimentTemplate) => {
    if (!user) {
      toast({
        title: 'Login Required',
        description: 'Please login to share templates',
        variant: 'destructive'
      });
      return;
    }

    try {
      // Generate unique share token
      const shareToken = crypto.randomUUID();
      
      let templateId = template.id;

      // If it's not already saved, save it first
      if (!template.isSaved) {
        const { data, error } = await supabase.from('saved_templates').insert({
          user_id: user.id,
          title: template.title,
          description: template.description,
          category: template.category,
          difficulty: template.difficulty,
          duration: template.duration,
          age_range: template.ageRange,
          learning_objectives: template.learningObjectives,
          materials: template.materials,
          steps: template.steps,
          expected_results: template.expectedResults,
          formulas: template.formulas,
          safety_notes: template.safetyNotes,
          pre_validation: template.preValidation,
          is_shared: true,
          share_token: shareToken
        }).select().single();

        if (error) throw error;
        templateId = data.id;
      } else {
        // Update existing template to be shared
        const { error } = await supabase
          .from('saved_templates')
          .update({
            is_shared: true,
            share_token: template.shareToken || shareToken
          })
          .eq('id', templateId)
          .eq('user_id', user.id);

        if (error) throw error;
      }

      const url = `${window.location.origin}/shared/${template.shareToken || shareToken}`;
      setShareUrl(url);
      setShareDialogOpen(true);
      loadSavedTemplates();
    } catch (error) {
      console.error('Error sharing template:', error);
      toast({
        title: 'Error',
        description: 'Could not share template',
        variant: 'destructive'
      });
    }
  };

  const handlePrint = (template: ExperimentTemplate) => {
    setSelectedTemplate(template);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const copyShareUrl = () => {
    navigator.clipboard.writeText(shareUrl);
    toast({
      title: 'Copied!',
      description: 'Share link copied to clipboard'
    });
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

            <div className="flex gap-3">
              <Button className="flex-1" size="lg" onClick={() => handleUseTemplate(selectedTemplate)}>
                Use This Template & Customize
              </Button>
              {!selectedTemplate.isSaved && (
                <Button variant="outline" size="lg" onClick={() => handleSaveTemplate(selectedTemplate)}>
                  <Heart className="w-4 h-4" />
                </Button>
              )}
              {selectedTemplate.isSaved && (
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={() => {
                    setTemplateToDelete(selectedTemplate.id);
                    setDeleteDialogOpen(true);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
              <Button variant="outline" size="lg" onClick={() => handleShareTemplate(selectedTemplate)}>
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => handlePrint(selectedTemplate)}>
                <Printer className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {selectedTemplate && <PrintTemplate template={selectedTemplate} />}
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
        <div className="flex gap-2">
          {user && (
            <Button 
              variant={showFavorites ? 'default' : 'outline'} 
              onClick={() => setShowFavorites(!showFavorites)}
            >
              <Heart className="w-4 h-4 mr-2" />
              My Favorites ({savedTemplates.length})
            </Button>
          )}
          <Button variant="ghost" onClick={onBack}>
            ← Back
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="advanced">Advanced</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {!showFavorites && (
        <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as ExperimentCategory)}>
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="chemistry">Chemistry</TabsTrigger>
            <TabsTrigger value="physics">Physics</TabsTrigger>
            <TabsTrigger value="biology">Biology</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="space-y-4 mt-6">
            <ScrollArea className="h-[600px] pr-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTemplates.map((template) => (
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
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => setSelectedTemplate(template)}
                      >
                        View Details
                      </Button>
                      {!template.isSaved ? (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSaveTemplate(template);
                          }}
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setTemplateToDelete(template.id);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
      )}

      {showFavorites && (
        <ScrollArea className="h-[600px] pr-4 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTemplates.length === 0 ? (
              <div className="col-span-2 text-center py-12">
                <Heart className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No saved templates yet. Save templates to access them quickly!</p>
              </div>
            ) : (
              filteredTemplates.map((template) => (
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
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => setSelectedTemplate(template)}
                      >
                        View Details
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setTemplateToDelete(template.id);
                          setDeleteDialogOpen(true);
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </ScrollArea>
      )}

      {/* Share Dialog */}
      <AlertDialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Share Template</AlertDialogTitle>
            <AlertDialogDescription>
              Share this template with other teachers using the link below:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-2">
            <Input value={shareUrl} readOnly className="flex-1" />
            <Button onClick={copyShareUrl}>Copy</Button>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction>Done</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Template</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove this template from your favorites?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (templateToDelete) {
                  handleDeleteTemplate(templateToDelete);
                  setTemplateToDelete(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
