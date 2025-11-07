import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, Target, CheckCircle2, AlertCircle, Beaker, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import type { ExperimentTemplate } from '@/lib/experimentTemplates';

export default function SharedTemplate() {
  const { shareToken } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [template, setTemplate] = useState<ExperimentTemplate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSharedTemplate();
  }, [shareToken]);

  const loadSharedTemplate = async () => {
    try {
      const { data, error } = await supabase
        .from('saved_templates')
        .select('*')
        .eq('share_token', shareToken)
        .eq('is_shared', true)
        .single();

      if (error) throw error;

      if (data) {
        setTemplate({
          id: data.id,
          title: data.title,
          description: data.description,
          category: data.category as any,
          difficulty: data.difficulty as any,
          duration: data.duration,
          ageRange: data.age_range,
          learningObjectives: data.learning_objectives as string[],
          materials: data.materials as string[],
          steps: data.steps as string[],
          expectedResults: data.expected_results,
          formulas: data.formulas as string[],
          safetyNotes: data.safety_notes,
          preValidation: data.pre_validation as any
        });
      }
    } catch (error) {
      console.error('Error loading shared template:', error);
      toast({
        title: 'Error',
        description: 'Could not load shared template',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToFavorites = async () => {
    if (!user || !template) return;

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
        pre_validation: template.preValidation,
        is_shared: false
      } as any);

      if (error) throw error;

      toast({
        title: 'Saved!',
        description: 'Template saved to your favorites'
      });
    } catch (error) {
      console.error('Error saving template:', error);
      toast({
        title: 'Error',
        description: 'Could not save template',
        variant: 'destructive'
      });
    }
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Template Not Found</CardTitle>
            <CardDescription>This shared template does not exist or is no longer available.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate(user ? '/' : '/auth')}>
              {user ? 'Go to Dashboard' : 'Go to Login'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(user ? '/' : '/auth')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            {user ? 'Back to Dashboard' : 'Go to Login'}
          </Button>
          {user && (
            <Button onClick={handleSaveToFavorites}>
              Save to My Favorites
            </Button>
          )}
        </div>

        <Card className="border-2">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-3xl">{template.title}</CardTitle>
                <CardDescription className="text-base">{template.description}</CardDescription>
              </div>
              <Badge className={difficultyColors[template.difficulty]}>
                {template.difficulty}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{template.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{template.ageRange}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${safetyColors[template.preValidation.safetyLevel]}`} />
                <span className="text-sm capitalize">{template.preValidation.safetyLevel}</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">Accuracy: {template.preValidation.scientificAccuracy}%</span>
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
                {template.learningObjectives.map((obj, idx) => (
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
                {template.materials.map((material, idx) => (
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
                {template.steps.map((step, idx) => (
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
              <p className="text-sm">{template.expectedResults}</p>
            </div>

            {/* Formulas */}
            {template.formulas && template.formulas.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Key Formulas</h3>
                <div className="space-y-2">
                  {template.formulas.map((formula, idx) => (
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
              <p className="text-sm">{template.safetyNotes}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}