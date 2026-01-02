import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, AlertTriangle, Beaker, ArrowLeft, Microscope, Atom } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { decodeSharedExperiment } from '@/lib/exportUtils';
import { storage } from '@/lib/storage';
import type { Experiment, ExperimentCategory } from '@/types/experiment';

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

export default function SharedTemplate() {
  const { shareToken } = useParams();
  const navigate = useNavigate();
  const { user, isGuest } = useAuth();
  const { toast } = useToast();
  const [experiment, setExperiment] = useState<Partial<Experiment> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!shareToken) {
      setLoading(false);
      return;
    }

    const decoded = decodeSharedExperiment(shareToken);
    if (decoded && decoded.title) {
      setExperiment(decoded);
    }
    setLoading(false);
  }, [shareToken]);

  const handleSaveExperiment = () => {
    if (!experiment) return;
    
    const newExperiment: Experiment = {
      id: Date.now().toString(),
      title: experiment.title || 'Untitled Experiment',
      category: experiment.category || 'chemistry',
      description: experiment.description || '',
      materials: experiment.materials || [],
      steps: experiment.steps || [],
      expectedResults: experiment.expectedResults || '',
      formulas: experiment.formulas,
      safetyNotes: experiment.safetyNotes,
      createdAt: Date.now()
    };

    storage.addExperiment(newExperiment);
    toast({
      title: 'Saved!',
      description: 'Experiment added to your library'
    });
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!experiment) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Content Not Found</CardTitle>
            <CardDescription>This shared content does not exist or is no longer available.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate(user || isGuest ? '/' : '/auth')}>
              {user || isGuest ? 'Go to Dashboard' : 'Go to Login'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const Icon = categoryIcons[experiment.category || 'chemistry'];
  const color = categoryColors[experiment.category || 'chemistry'];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate(user || isGuest ? '/' : '/auth')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            {user || isGuest ? 'Back to Dashboard' : 'Go to Login'}
          </Button>
          {(user || isGuest) && (
            <Button onClick={handleSaveExperiment}>
              Save to My Library
            </Button>
          )}
        </div>

        <Card className="border-2">
          <CardHeader>
            <div className="flex items-start gap-4">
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
                    className="border capitalize"
                  >
                    {experiment.category}
                  </Badge>
                </div>
                <CardDescription className="text-base">{experiment.description}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Beaker className="w-5 h-5" />
                Materials Required
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {experiment.materials?.map((material, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm bg-muted/50 rounded-md p-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {material}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Procedure</h3>
              <div className="space-y-3">
                {experiment.steps?.map((step, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div 
                      className="flex items-center justify-center w-8 h-8 rounded-full font-semibold flex-shrink-0"
                      style={{ backgroundColor: `${color}20`, color }}
                    >
                      {idx + 1}
                    </div>
                    <p className="text-sm pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                Expected Results
              </h3>
              <p className="text-sm">{experiment.expectedResults}</p>
            </div>

            {experiment.formulas && experiment.formulas.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Key Formulas</h3>
                <div className="space-y-2">
                  {experiment.formulas.map((formula, idx) => (
                    <div key={idx} className="font-mono text-sm bg-muted/50 rounded-md p-3">
                      {formula}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {experiment.safetyNotes && (
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
                  <AlertTriangle className="w-5 h-5" />
                  Safety Notes
                </h3>
                <p className="text-sm">{experiment.safetyNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
