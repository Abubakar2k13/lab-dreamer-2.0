import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Settings, Volume2, VolumeX, Vibrate, HelpCircle } from 'lucide-react';
import { isSoundEnabled, setSoundEnabled, isHapticEnabled, setHapticEnabled } from '@/lib/soundEffects';
import { resetTutorial } from '@/components/InfiniteModeTutorial';

interface InfiniteModeSettingsProps {
  onShowTutorial: () => void;
}

export function InfiniteModeSettings({ onShowTutorial }: InfiniteModeSettingsProps) {
  const [soundOn, setSoundOn] = useState(true);
  const [hapticOn, setHapticOn] = useState(true);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
    setHapticOn(isHapticEnabled());
  }, []);

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    setSoundOn(enabled);
  };

  const handleHapticToggle = (enabled: boolean) => {
    setHapticEnabled(enabled);
    setHapticOn(enabled);
  };

  const handleResetTutorial = () => {
    resetTutorial();
    onShowTutorial();
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Settings className="w-4 h-4" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Settings
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Audio & Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {soundOn ? (
                    <Volume2 className="w-4 h-4 text-primary" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-muted-foreground" />
                  )}
                  <Label htmlFor="sound">Sound Effects</Label>
                </div>
                <Switch
                  id="sound"
                  checked={soundOn}
                  onCheckedChange={handleSoundToggle}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Vibrate className={`w-4 h-4 ${hapticOn ? 'text-primary' : 'text-muted-foreground'}`} />
                  <Label htmlFor="haptic">Haptic Feedback</Label>
                </div>
                <Switch
                  id="haptic"
                  checked={hapticOn}
                  onCheckedChange={handleHapticToggle}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Help</CardTitle>
            </CardHeader>
            <CardContent>
              <Button 
                variant="outline" 
                className="w-full gap-2"
                onClick={handleResetTutorial}
              >
                <HelpCircle className="w-4 h-4" />
                Show Tutorial Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}
