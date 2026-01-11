import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Trophy, Lock, Check } from 'lucide-react';
import { achievements, getUnlockedAchievements, getAchievementProgress, Achievement } from '@/lib/achievements';
import { cn } from '@/lib/utils';

interface AchievementsPanelProps {
  className?: string;
}

export function AchievementsPanel({ className }: AchievementsPanelProps) {
  const [unlockedAchievements, setUnlockedAchievements] = useState<Achievement[]>([]);
  const [progress, setProgress] = useState({ unlocked: 0, total: 0, percentage: 0 });

  useEffect(() => {
    const loadAchievements = () => {
      setUnlockedAchievements(getUnlockedAchievements());
      setProgress(getAchievementProgress());
    };
    
    loadAchievements();
    
    // Listen for storage changes
    const handleStorage = () => loadAchievements();
    window.addEventListener('storage', handleStorage);
    
    // Check periodically for updates
    const interval = setInterval(loadAchievements, 1000);
    
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const isUnlocked = (id: string) => unlockedAchievements.some(a => a.id === id);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className={cn("gap-2", className)}>
          <Trophy className="w-4 h-4 text-yellow-500" />
          <span>{progress.unlocked}/{progress.total}</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Achievements
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Progress */}
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{progress.percentage}%</span>
                </div>
                <Progress value={progress.percentage} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  {progress.unlocked} of {progress.total} achievements unlocked
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Achievements list */}
          <div className="space-y-3">
            {achievements.map((achievement) => {
              const unlocked = isUnlocked(achievement.id);
              return (
                <Card
                  key={achievement.id}
                  className={cn(
                    "transition-all",
                    unlocked 
                      ? "bg-primary/5 border-primary/20" 
                      : "bg-muted/30 opacity-70"
                  )}
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center text-2xl",
                        unlocked 
                          ? "bg-primary/10" 
                          : "bg-muted"
                      )}
                    >
                      {unlocked ? (
                        achievement.emoji
                      ) : (
                        <Lock className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={cn(
                          "font-medium truncate",
                          !unlocked && "text-muted-foreground"
                        )}>
                          {achievement.name}
                        </h3>
                        {unlocked && (
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {achievement.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

interface AchievementNotificationProps {
  achievement: Achievement;
  onClose: () => void;
}

export function AchievementNotification({ achievement, onClose }: AchievementNotificationProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-scale-in">
      <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/50 shadow-xl">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-yellow-500/20 flex items-center justify-center text-3xl animate-bounce">
            {achievement.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
                Achievement Unlocked!
              </span>
            </div>
            <h3 className="font-bold text-lg">{achievement.name}</h3>
            <p className="text-sm text-muted-foreground">{achievement.description}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
