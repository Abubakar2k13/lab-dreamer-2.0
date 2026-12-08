import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CombinableItem, checkCombination, CombinationResult } from '@/lib/combinations';
import { Flame, Sparkles, X } from 'lucide-react';

interface CombinationAreaProps {
  item1: CombinableItem | null;
  item2: CombinableItem | null;
  onClear: () => void;
}

export function CombinationArea({ item1, item2, onClear }: CombinationAreaProps) {
  const [result, setResult] = useState<CombinationResult['result'] | null>(null);
  const [showExplosion, setShowExplosion] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleCombine = () => {
    if (!item1 || !item2) return;

    const combinationResult = checkCombination(item1, item2);
    
    if (combinationResult.success) {
      if (combinationResult.explosive) {
        setShowExplosion(true);
        setTimeout(() => {
          setShowExplosion(false);
          setResult(combinationResult.result);
        }, 1500);
      } else {
        setResult(combinationResult.result);
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    }
  };

  const handleReset = () => {
    setResult(null);
    setShowError(false);
    onClear();
  };

  return (
    <div className="relative">
      <Card className="min-h-[300px]">
        <CardContent className="p-8">
          {showExplosion && (
            <div className="absolute inset-0 flex items-center justify-center z-50 animate-scale-in">
              <div className="text-9xl animate-pulse">💥</div>
              <div className="absolute inset-0 bg-orange-500/20 rounded-lg animate-fade-in" />
            </div>
          )}

          {showError && (
            <div className="absolute inset-0 flex items-center justify-center z-40 animate-fade-in">
              <div className="text-center">
                <div className="text-6xl mb-4">❌</div>
                <div className="text-2xl font-bold text-destructive">Oops, try again!</div>
                <div className="text-muted-foreground mt-2">These don't combine</div>
              </div>
            </div>
          )}

          {result ? (
            <div className="text-center animate-scale-in">
              <div className="text-8xl mb-4">{result.emoji}</div>
              <h3 className="text-3xl font-bold mb-2">{result.name}</h3>
              <p className="text-muted-foreground mb-6">{result.description}</p>
              <Button onClick={handleReset} variant="outline">
                <Sparkles className="w-4 h-4 mr-2" />
                Try Another Combination
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4 items-center">
                {/* Item 1 Slot */}
                <div className="flex justify-center">
                  {item1 ? (
                    <Card className="w-full bg-primary/10 border-primary/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-4xl mb-2">{item1.emoji || '🔬'}</div>
                        <div className="font-medium text-sm">{item1.name}</div>
                        <div className="text-xs text-muted-foreground capitalize">{item1.type}</div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="w-full border-dashed border-2">
                      <CardContent className="p-4 text-center text-muted-foreground">
                        <div className="text-4xl mb-2">?</div>
                        <div className="text-sm">Select Item 1</div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                {/* Plus Sign */}
                <div className="flex justify-center">
                  <div className="text-4xl font-bold text-primary">+</div>
                </div>

                {/* Item 2 Slot */}
                <div className="flex justify-center">
                  {item2 ? (
                    <Card className="w-full bg-primary/10 border-primary/50">
                      <CardContent className="p-4 text-center">
                        <div className="text-4xl mb-2">{item2.emoji || '🔬'}</div>
                        <div className="font-medium text-sm">{item2.name}</div>
                        <div className="text-xs text-muted-foreground capitalize">{item2.type}</div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="w-full border-dashed border-2">
                      <CardContent className="p-4 text-center text-muted-foreground">
                        <div className="text-4xl mb-2">?</div>
                        <div className="text-sm">Select Item 2</div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <Button
                  onClick={handleCombine}
                  disabled={!item1 || !item2}
                  size="lg"
                  className="min-w-[200px]"
                >
                  <Flame className="w-5 h-5 mr-2" />
                  Combine!
                </Button>
                {(item1 || item2) && (
                  <Button onClick={handleReset} variant="outline" size="lg">
                    <X className="w-5 h-5 mr-2" />
                    Clear
                  </Button>
                )}
              </div>

              <div className="text-center text-sm text-muted-foreground">
                Select two items from any category below to combine them
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
