import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Lightbulb, X, ChevronRight, Sparkles } from 'lucide-react';
import { getRandomHint, getUndiscoveredCount } from '@/lib/suggestions';
import { playSoundIfEnabled, triggerHapticIfEnabled } from '@/lib/soundEffects';

interface DiscoveredItem {
  id: string;
  name: string;
  emoji: string;
  type: 'element' | 'compound' | 'physics' | 'biology' | 'discovery';
}

interface HintSystemProps {
  discoveries: DiscoveredItem[];
  combinations: Record<string, { name: string; emoji: string }>;
}

const HINTS_STORAGE_KEY = 'infinite-mode-hints-remaining';
const HINT_COOLDOWN_KEY = 'infinite-mode-hint-cooldown';
const MAX_HINTS = 5;
const COOLDOWN_MS = 30000; // 30 seconds

export const HintSystem = ({ discoveries, combinations }: HintSystemProps) => {
  const [currentHint, setCurrentHint] = useState<{ item1: DiscoveredItem; item2: DiscoveredItem; resultName: string } | null>(null);
  const [hintsRemaining, setHintsRemaining] = useState(() => {
    const saved = localStorage.getItem(HINTS_STORAGE_KEY);
    return saved ? parseInt(saved, 10) : MAX_HINTS;
  });
  const [cooldownEnd, setCooldownEnd] = useState<number | null>(() => {
    const saved = localStorage.getItem(HINT_COOLDOWN_KEY);
    if (saved) {
      const end = parseInt(saved, 10);
      if (end > Date.now()) return end;
    }
    return null;
  });
  const [timeLeft, setTimeLeft] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const undiscoveredCount = getUndiscoveredCount(discoveries, combinations);

  useEffect(() => {
    localStorage.setItem(HINTS_STORAGE_KEY, hintsRemaining.toString());
  }, [hintsRemaining]);

  useEffect(() => {
    if (!cooldownEnd) {
      setTimeLeft(0);
      return;
    }

    const interval = setInterval(() => {
      const remaining = cooldownEnd - Date.now();
      if (remaining <= 0) {
        setCooldownEnd(null);
        localStorage.removeItem(HINT_COOLDOWN_KEY);
        setTimeLeft(0);
      } else {
        setTimeLeft(Math.ceil(remaining / 1000));
      }
    }, 100);

    return () => clearInterval(interval);
  }, [cooldownEnd]);

  // Regenerate hints every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setHintsRemaining(prev => {
        const newValue = Math.min(prev + 1, MAX_HINTS);
        localStorage.setItem(HINTS_STORAGE_KEY, newValue.toString());
        return newValue;
      });
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const requestHint = () => {
    if (hintsRemaining <= 0) {
      playSoundIfEnabled('error');
      triggerHapticIfEnabled('error');
      return;
    }

    if (cooldownEnd && cooldownEnd > Date.now()) {
      playSoundIfEnabled('error');
      triggerHapticIfEnabled('error');
      return;
    }

    const hint = getRandomHint(discoveries, combinations);
    if (hint) {
      setCurrentHint(hint);
      setShowHint(true);
      setHintsRemaining(prev => prev - 1);
      
      const newCooldownEnd = Date.now() + COOLDOWN_MS;
      setCooldownEnd(newCooldownEnd);
      localStorage.setItem(HINT_COOLDOWN_KEY, newCooldownEnd.toString());
      
      playSoundIfEnabled('combine');
      triggerHapticIfEnabled('medium');
    } else {
      // No hints available
      playSoundIfEnabled('error');
      triggerHapticIfEnabled('error');
    }
  };

  const isDisabled = hintsRemaining <= 0 || (cooldownEnd !== null && cooldownEnd > Date.now()) || undiscoveredCount === 0;

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={requestHint}
        disabled={isDisabled}
        className="relative"
      >
        <Lightbulb className="w-4 h-4 mr-2" />
        Hint
        {hintsRemaining > 0 && (
          <span className="ml-1 text-xs bg-primary/20 text-primary px-1.5 rounded-full">
            {hintsRemaining}
          </span>
        )}
        {timeLeft > 0 && (
          <span className="ml-1 text-xs text-muted-foreground">
            ({timeLeft}s)
          </span>
        )}
      </Button>

      {/* Hint Display Modal */}
      {showHint && currentHint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-sm w-full p-6 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowHint(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="text-lg font-bold mb-4">Try This Combination!</h3>
              
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
                  <span className="text-xl">{currentHint.item1.emoji}</span>
                  <span className="font-medium">{currentHint.item1.name}</span>
                </div>
                
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
                
                <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
                  <span className="text-xl">{currentHint.item2.emoji}</span>
                  <span className="font-medium">{currentHint.item2.name}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-2 text-primary">
                <Sparkles className="w-4 h-4" />
                <span className="font-medium">Creates something new!</span>
              </div>
              
              <p className="text-sm text-muted-foreground mt-4">
                {undiscoveredCount} more combinations to discover
              </p>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};
