import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar, Trophy, Clock, Sparkles, Check, Gift, Star, Zap } from 'lucide-react';
import { 
  getDailyChallenges, 
  getChallengeProgress, 
  DailyChallenge,
  ChallengeProgress,
  getTimeUntilReset,
  getTodayPoints
} from '@/lib/dailyChallenges';
import { cn } from '@/lib/utils';

interface DailyChallengesProps {
  discoveries: { id: string; name: string }[];
  onChallengeComplete?: (challenge: DailyChallenge) => void;
}

export const DailyChallenges = ({ discoveries, onChallengeComplete }: DailyChallengesProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [challenges, setChallenges] = useState<DailyChallenge[]>([]);
  const [progress, setProgress] = useState<Record<string, ChallengeProgress>>({});
  const [timeUntilReset, setTimeUntilReset] = useState('');

  useEffect(() => {
    setChallenges(getDailyChallenges());
    setProgress(getChallengeProgress());
    setTimeUntilReset(getTimeUntilReset());

    // Update timer every minute
    const interval = setInterval(() => {
      setTimeUntilReset(getTimeUntilReset());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Calculate completion for each challenge based on discoveries
  const getCompletionForChallenge = (challenge: DailyChallenge): string[] => {
    const discoveryIds = discoveries.map(d => d.id.toLowerCase().replace(/\s+/g, '-'));
    return challenge.targetCombinations.filter(target => 
      discoveryIds.includes(target) || discoveryIds.includes(target.replace(/-/g, ' '))
    );
  };

  const completedCount = challenges.filter(c => {
    const completed = getCompletionForChallenge(c);
    return completed.length === c.targetCombinations.length;
  }).length;

  const totalPoints = getTodayPoints(challenges, progress);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-500 border-green-500/30 bg-green-500/10';
      case 'medium': return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
      case 'hard': return 'text-red-500 border-red-500/30 bg-red-500/10';
      default: return 'text-muted-foreground';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '⭐';
      case 'medium': return '⭐⭐';
      case 'hard': return '⭐⭐⭐';
      default: return '⭐';
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2 relative">
            <Calendar className="w-4 h-4" />
            Daily
            {completedCount > 0 && (
              <Badge variant="default" className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                {completedCount}
              </Badge>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Daily Challenges
            </DialogTitle>
          </DialogHeader>

          {/* Header stats */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <Card className="p-3 text-center">
              <Trophy className="w-5 h-5 mx-auto mb-1 text-yellow-500" />
              <p className="text-lg font-bold">{completedCount}/{challenges.length}</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </Card>
            <Card className="p-3 text-center">
              <Zap className="w-5 h-5 mx-auto mb-1 text-primary" />
              <p className="text-lg font-bold">{totalPoints}</p>
              <p className="text-xs text-muted-foreground">Points</p>
            </Card>
            <Card className="p-3 text-center">
              <Clock className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
              <p className="text-lg font-bold">{timeUntilReset}</p>
              <p className="text-xs text-muted-foreground">Resets in</p>
            </Card>
          </div>

          {/* Challenges list */}
          <div className="space-y-3">
            {challenges.map((challenge) => {
              const completed = getCompletionForChallenge(challenge);
              const isComplete = completed.length === challenge.targetCombinations.length;
              const progressPercent = (completed.length / challenge.targetCombinations.length) * 100;

              return (
                <Card 
                  key={challenge.id} 
                  className={cn(
                    "p-4 transition-all",
                    isComplete && "bg-primary/5 border-primary/30"
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {isComplete ? (
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                          <Star className="w-4 h-4 text-muted-foreground" />
                        </div>
                      )}
                      <div>
                        <h4 className="font-medium">{challenge.title}</h4>
                        <p className="text-xs text-muted-foreground">{challenge.description}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className={getDifficultyColor(challenge.difficulty)}>
                      {getDifficultyIcon(challenge.difficulty)}
                    </Badge>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>{completed.length}/{challenge.targetCombinations.length} discoveries</span>
                      <span>{Math.round(progressPercent)}%</span>
                    </div>
                    <Progress value={progressPercent} className="h-2" />
                  </div>

                  {/* Target items */}
                  <div className="flex flex-wrap gap-1 mt-3">
                    {challenge.targetCombinations.map((target) => {
                      const isDiscovered = completed.includes(target);
                      return (
                        <Badge 
                          key={target}
                          variant={isDiscovered ? "default" : "outline"}
                          className={cn(
                            "text-xs capitalize",
                            isDiscovered && "bg-primary"
                          )}
                        >
                          {isDiscovered && <Check className="w-3 h-3 mr-1" />}
                          {target.replace(/-/g, ' ')}
                        </Badge>
                      );
                    })}
                  </div>

                  {/* Reward */}
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                    <Gift className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">
                      Reward: {challenge.reward.type === 'points' 
                        ? `+${challenge.reward.value} points` 
                        : `"${challenge.reward.value}" badge`}
                    </span>
                    {isComplete && (
                      <Badge variant="secondary" className="ml-auto">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Claimed
                      </Badge>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Tips */}
          <Card className="p-3 mt-4 bg-muted/50">
            <p className="text-xs text-muted-foreground text-center">
              💡 Tip: Complete all 3 challenges to earn bonus rewards!
              New challenges appear every day at midnight.
            </p>
          </Card>
        </DialogContent>
      </Dialog>

      {/* Challenge completion notification */}
      {completedCount === challenges.length && completedCount > 0 && (
        <div className="fixed bottom-4 right-4 z-50 animate-bounce">
          <Card className="p-4 bg-primary text-primary-foreground shadow-xl">
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8" />
              <div>
                <p className="font-bold">All Challenges Complete!</p>
                <p className="text-sm opacity-80">Come back tomorrow for more</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

// Challenge completion notification component
export const ChallengeCompleteNotification = ({ 
  challenge, 
  onClose 
}: { 
  challenge: DailyChallenge; 
  onClose: () => void;
}) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top">
      <Card className="p-4 bg-gradient-to-r from-yellow-500/20 to-primary/20 border-yellow-500/50 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
          <div>
            <p className="font-bold">Challenge Complete!</p>
            <p className="text-sm text-muted-foreground">{challenge.title}</p>
            <p className="text-xs text-primary">
              +{challenge.reward.type === 'points' ? `${challenge.reward.value} points` : challenge.reward.value}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
