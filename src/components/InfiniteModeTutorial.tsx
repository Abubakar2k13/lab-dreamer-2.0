import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Sparkles, GripHorizontal, Zap, Trophy, X } from 'lucide-react';

interface TutorialStep {
  title: string;
  description: string;
  icon: React.ReactNode;
  animation?: string;
}

const tutorialSteps: TutorialStep[] = [
  {
    title: 'Welcome to Infinite Mode! 🎉',
    description: 'Discover the wonders of science by combining elements! Start with basic elements and create increasingly complex discoveries.',
    icon: <Sparkles className="w-12 h-12 text-primary" />,
  },
  {
    title: 'Drag & Drop Elements',
    description: 'Tap and hold any element from the sidebar, then drag it onto the canvas. Release to place it.',
    icon: <GripHorizontal className="w-12 h-12 text-primary" />,
  },
  {
    title: 'Combine Elements',
    description: 'Drag one element close to another on the canvas. If they can combine, a new discovery will be created!',
    icon: <Zap className="w-12 h-12 text-yellow-500" />,
  },
  {
    title: 'Unlock Discoveries',
    description: 'New discoveries are saved to your sidebar. Use them to create even more complex elements! Can you discover the Universe?',
    icon: <Sparkles className="w-12 h-12 text-purple-500" />,
  },
  {
    title: 'Earn Achievements',
    description: 'Complete challenges and earn badges for your discoveries. Try to unlock them all!',
    icon: <Trophy className="w-12 h-12 text-yellow-500" />,
  },
];

const TUTORIAL_KEY = 'infinite-mode-tutorial-completed';

interface InfiniteModeTutorialProps {
  onComplete: () => void;
}

export function InfiniteModeTutorial({ onComplete }: InfiniteModeTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const completed = localStorage.getItem(TUTORIAL_KEY);
    if (completed === 'true') {
      setIsVisible(false);
      onComplete();
    }
  }, [onComplete]);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = () => {
    localStorage.setItem(TUTORIAL_KEY, 'true');
    setIsVisible(false);
    onComplete();
  };

  if (!isVisible) return null;

  const step = tutorialSteps[currentStep];
  const isLastStep = currentStep === tutorialSteps.length - 1;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
      <Card className="max-w-md w-full p-6 relative animate-scale-in">
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-6">
          {/* Progress dots */}
          <div className="flex justify-center gap-2">
            {tutorialSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentStep
                    ? 'bg-primary'
                    : index < currentStep
                    ? 'bg-primary/50'
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>

          {/* Icon */}
          <div className="flex justify-center animate-bounce">
            {step.icon}
          </div>

          {/* Content */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">{step.title}</h2>
            <p className="text-muted-foreground">{step.description}</p>
          </div>

          {/* Demo animation for specific steps */}
          {currentStep === 1 && (
            <div className="bg-muted/50 rounded-lg p-4 relative overflow-hidden">
              <div className="flex items-center gap-2 animate-pulse">
                <div className="px-3 py-2 bg-card rounded-lg border shadow-sm">
                  <span>💧 Water</span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
                <div className="w-24 h-10 border-2 border-dashed border-primary/50 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Canvas</span>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="bg-muted/50 rounded-lg p-4 relative overflow-hidden">
              <div className="flex items-center justify-center gap-4">
                <div className="px-3 py-2 bg-card rounded-lg border shadow-sm animate-pulse">
                  <span>💨 Hydrogen</span>
                </div>
                <div className="text-2xl">+</div>
                <div className="px-3 py-2 bg-card rounded-lg border shadow-sm animate-pulse">
                  <span>💨 Oxygen</span>
                </div>
                <div className="text-2xl">=</div>
                <div className="px-3 py-2 bg-primary/20 rounded-lg border border-primary shadow-lg">
                  <span>💧 Water</span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 justify-center">
            <Button variant="ghost" onClick={handleSkip}>
              Skip Tutorial
            </Button>
            <Button onClick={handleNext}>
              {isLastStep ? (
                <>
                  Start Discovering!
                  <Sparkles className="w-4 h-4 ml-2" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export const resetTutorial = () => {
  localStorage.removeItem(TUTORIAL_KEY);
};
