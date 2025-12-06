import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Experiment } from '@/types/experiment';
import { Play, Pause, RotateCcw, Calculator, Beaker, CheckCircle2, AlertTriangle, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RateLimitNotice } from './RateLimitNotice';
import { useAuth } from '@/contexts/AuthContext';

interface ExperimentSimulationProps {
  experiment: Experiment;
}

const categoryColors = {
  biology: 'hsl(var(--biology))',
  chemistry: 'hsl(var(--chemistry))',
  physics: 'hsl(var(--physics))'
};

export function ExperimentSimulation({ experiment }: ExperimentSimulationProps) {
  const { session } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [formulaInputs, setFormulaInputs] = useState<Record<string, string>>({});
  const [formulaResults, setFormulaResults] = useState<Record<string, string>>({});
  const [stepVideos, setStepVideos] = useState<Record<number, string>>({});
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [rateLimitRetryAfter, setRateLimitRetryAfter] = useState<number | null>(null);
  
  const color = categoryColors[experiment.category];
  const progress = ((currentStep + 1) / experiment.steps.length) * 100;

  // Generate video for current step
  const generateStepVideo = async (stepIndex: number) => {
    if (stepVideos[stepIndex]) return; // Already generated
    
    setLoadingVideo(true);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-experiment-video`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          title: experiment.title,
          steps: experiment.steps,
          category: experiment.category,
          materials: experiment.materials,
          currentStep: stepIndex + 1
        })
      });

      // Handle rate limiting
      if (response.status === 429) {
        const data = await response.json();
        setRateLimitRetryAfter(data.retryAfter || 60);
        return;
      }

      if (response.ok) {
        const { imageUrl } = await response.json();
        setStepVideos(prev => ({ ...prev, [stepIndex]: imageUrl }));
      }
    } catch (error) {
      console.error('Error generating video:', error);
    } finally {
      setLoadingVideo(false);
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (currentStep < experiment.steps.length - 1) {
        setTimeout(() => {
          setCurrentStep(prev => prev + 1);
          setIsPlaying(false);
        }, 2000);
      } else {
        setIsPlaying(false);
      }
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
    setFormulaInputs({});
    setFormulaResults({});
  };

  const handleNext = () => {
    if (currentStep < experiment.steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      generateStepVideo(nextStep);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  // Generate video for first step on mount
  useState(() => {
    generateStepVideo(0);
  });

  const calculateFormula = (formula: string, index: number) => {
    // Simple calculation demo - in real app, you'd use a proper math parser
    try {
      const variables = formula.match(/[a-zA-Z]+/g) || [];
      let expression = formula;
      
      // Replace variables with their input values
      variables.forEach(variable => {
        const value = formulaInputs[`${index}-${variable}`];
        if (value) {
          expression = expression.replace(new RegExp(variable, 'g'), value);
        }
      });

      // Simple evaluation (in production, use a safe math parser library)
      const result = expression;
      setFormulaResults({ ...formulaResults, [index]: result });
    } catch (error) {
      setFormulaResults({ ...formulaResults, [index]: 'Error in calculation' });
    }
  };

  const validation = experiment.validation;
  const safetyColor = validation?.safetyLevel === 'safe' ? 'hsl(var(--biology))' : 
                      validation?.safetyLevel === 'caution' ? '#f59e0b' : '#ef4444';

  return (
    <div className="space-y-6">
      {rateLimitRetryAfter && (
        <RateLimitNotice 
          retryAfter={rateLimitRetryAfter} 
          onExpire={() => setRateLimitRetryAfter(null)} 
        />
      )}
      
      {/* AI Validation Results */}
      {validation && (
        <div className="space-y-4">
          {/* Feasibility Check */}
          <Alert className={validation.isFeasible ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}>
            {validation.isFeasible ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <XCircle className="h-5 w-5 text-red-600" />
            )}
            <AlertTitle className="text-lg font-bold">
              {validation.isFeasible ? 'Experiment is Scientifically Feasible ✓' : 'Experiment Needs Revision'}
            </AlertTitle>
            <AlertDescription>
              <div className="mt-2 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Scientific Accuracy:</span>
                  <Progress value={validation.scientificAccuracy} className="h-2 flex-1 max-w-xs" />
                  <span className="text-sm font-bold">{validation.scientificAccuracy}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Safety Level:</span>
                  <Badge style={{ backgroundColor: `${safetyColor}20`, color: safetyColor, borderColor: safetyColor }} className="border">
                    {validation.safetyLevel.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </AlertDescription>
          </Alert>

          {/* Actual vs Expected Outcome */}
          <Card className="border-2" style={{ borderColor: color }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Beaker className="w-5 h-5" style={{ color }} />
                What Will Actually Happen
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Predicted Outcome:</h4>
                <p className="text-sm leading-relaxed">{validation.actualOutcome}</p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: `${color}10` }}>
                <h4 className="font-semibold mb-2">Comparison with Your Expectations:</h4>
                <p className="text-sm leading-relaxed">{validation.comparedToExpected}</p>
              </div>
            </CardContent>
          </Card>

          {/* Safety Warnings */}
          {validation.safetyWarnings.length > 0 && (
            <Alert className="border-orange-500 bg-orange-50">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <AlertTitle className="text-lg font-bold">Safety Warnings</AlertTitle>
              <AlertDescription>
                <ul className="mt-2 space-y-1 list-disc list-inside">
                  {validation.safetyWarnings.map((warning: string, idx: number) => (
                    <li key={idx} className="text-sm">{warning}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          {/* Corrections Needed */}
          {validation.corrections.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <XCircle className="w-5 h-5" />
                  Required Corrections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {validation.corrections.map((correction: string, idx: number) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <span className="font-bold text-red-600">{idx + 1}.</span>
                      <span>{correction}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Improvements */}
          {validation.improvements.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2" style={{ color }}>
                  <Lightbulb className="w-5 h-5" />
                  Suggested Improvements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {validation.improvements.map((improvement: string, idx: number) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <span className="font-bold" style={{ color }}>{idx + 1}.</span>
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Material Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Material Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{validation.materialAnalysis}</p>
            </CardContent>
          </Card>

          {/* Formula Validation */}
          {experiment.formulas && experiment.formulas.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Formula Validation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed">{validation.formulaValidation}</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Beaker className="w-5 h-5" style={{ color }} />
              Live Demonstration
            </CardTitle>
            <Badge style={{ backgroundColor: `${color}20`, color, borderColor: color }} className="border">
              {experiment.category}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">Step {currentStep + 1} of {experiment.steps.length}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Materials Display */}
          <div>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              Materials in Use
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {experiment.materials.map((material, index) => (
                <div
                  key={index}
                  className="px-3 py-2 rounded-lg border text-sm"
                  style={{ 
                    backgroundColor: `${color}05`,
                    borderColor: `${color}30`
                  }}
                >
                  {material}
                </div>
              ))}
            </div>
          </div>

          {/* Current Step Display with Live Video */}
          <div className="space-y-4">
            {/* Video Demonstration */}
            <div className="rounded-lg overflow-hidden border-2" style={{ borderColor: `${color}40` }}>
              {loadingVideo ? (
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: color, borderTopColor: 'transparent' }} />
                    <p className="text-sm font-semibold" style={{ color }}>Generating Video...</p>
                  </div>
                </div>
              ) : stepVideos[currentStep] ? (
                <div className="relative aspect-video bg-black">
                  <img 
                    src={stepVideos[currentStep]} 
                    alt={`Step ${currentStep + 1} demonstration`}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <span className="text-white text-sm font-semibold">AI Generated</span>
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <Button onClick={() => generateStepVideo(currentStep)} style={{ backgroundColor: color }} className="text-white">
                    <Play className="w-4 h-4 mr-2" />
                    Generate Video
                  </Button>
                </div>
              )}
            </div>

            {/* Step Details */}
            <div className="border rounded-lg p-6" style={{ borderColor: `${color}30` }}>
              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0"
                  style={{ backgroundColor: `${color}20`, color }}
                >
                  {currentStep + 1}
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="font-semibold mb-2">Current Step</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {experiment.steps[currentStep]}
                    </p>
                  </div>
                  {validation?.stepByStepPredictions?.[currentStep] && (
                    <div className="p-3 rounded-lg" style={{ backgroundColor: `${color}10`, borderLeft: `3px solid ${color}` }}>
                      <h4 className="text-xs font-semibold mb-1" style={{ color }}>AI Prediction for This Step:</h4>
                      <p className="text-xs leading-relaxed">
                        {validation.stepByStepPredictions[currentStep]}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button variant="outline" size="icon" onClick={handleReset}>
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handlePrev}
              disabled={currentStep === 0}
            >
              ←
            </Button>
            <Button 
              variant="default" 
              size="icon"
              onClick={handlePlayPause}
              disabled={currentStep === experiment.steps.length - 1}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={handleNext}
              disabled={currentStep === experiment.steps.length - 1}
            >
              →
            </Button>
          </div>

          {/* Completion Message */}
          {currentStep === experiment.steps.length - 1 && (
            <div 
              className="flex items-center gap-3 p-4 rounded-lg"
              style={{ backgroundColor: `${color}10`, borderLeft: `4px solid ${color}` }}
            >
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color }} />
              <div>
                <h4 className="font-semibold text-sm mb-1">Experiment Complete!</h4>
                <p className="text-sm text-muted-foreground">{experiment.expectedResults}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Formula Calculator */}
      {experiment.formulas && experiment.formulas.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="w-5 h-5" />
              Formula Calculator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {experiment.formulas.map((formula, index) => {
              const variables = formula.match(/[a-zA-Z]+/g) || [];
              const uniqueVariables = [...new Set(variables)];

              return (
                <div key={index} className="space-y-3 p-4 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-sm">{formula}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {uniqueVariables.map((variable) => (
                      <div key={variable}>
                        <Label className="text-xs">{variable}</Label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={formulaInputs[`${index}-${variable}`] || ''}
                          onChange={(e) => 
                            setFormulaInputs({
                              ...formulaInputs,
                              [`${index}-${variable}`]: e.target.value
                            })
                          }
                          className="h-8 text-sm"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <Button 
                      size="sm" 
                      onClick={() => calculateFormula(formula, index)}
                      style={{ backgroundColor: color }}
                      className="text-white"
                    >
                      Calculate
                    </Button>
                    {formulaResults[index] && (
                      <div className="flex-1 px-3 py-1.5 bg-muted rounded text-sm font-mono">
                        Result: {formulaResults[index]}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
