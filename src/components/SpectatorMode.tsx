import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Eye, Users, Clock, Trophy, Zap, Loader2, Radio } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Player {
  id: string;
  name: string;
  score: number;
  isHost: boolean;
}

interface GameState {
  isActive: boolean;
  timeLeft: number;
  players: Player[];
}

export const SpectatorMode = () => {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [isSpectating, setIsSpectating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    isActive: false,
    timeLeft: 0,
    players: []
  });
  const [spectatorCount, setSpectatorCount] = useState(0);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const joinAsSpectator = async () => {
    if (!roomCodeInput.trim()) {
      toast({ title: "Enter a room code", variant: "destructive" });
      return;
    }

    setLoading(true);
    const code = roomCodeInput.toUpperCase();
    const spectatorId = `spectator_${Date.now()}`;

    const channel = supabase.channel(`multiplayer:${code}`, {
      config: { presence: { key: spectatorId } }
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const allPresence = Object.values(state).flat();
        
        // Filter players (non-spectators)
        const playerList = allPresence
          .filter((p: Record<string, unknown>) => !p.isSpectator)
          .map((p: Record<string, unknown>) => ({
            id: p.id as string,
            name: p.name as string,
            score: (p.score as number) || 0,
            isHost: (p.isHost as boolean) || false
          }));
        
        // Count spectators
        const spectators = allPresence.filter((p: Record<string, unknown>) => p.isSpectator).length;
        
        setGameState(prev => ({ ...prev, players: playerList }));
        setSpectatorCount(spectators);
      })
      .on('broadcast', { event: 'game_start' }, ({ payload }) => {
        setGameState(prev => ({
          ...prev,
          isActive: true,
          timeLeft: payload.timeLimit
        }));
        toast({ title: "🎮 Game started!" });
      })
      .on('broadcast', { event: 'score_update' }, ({ payload }) => {
        setGameState(prev => ({
          ...prev,
          players: prev.players.map(p => 
            p.id === payload.playerId ? { ...p, score: payload.score } : p
          )
        }));
      })
      .on('broadcast', { event: 'game_end' }, () => {
        setGameState(prev => ({ ...prev, isActive: false }));
        toast({ title: "🏆 Game ended!" });
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            id: spectatorId,
            name: 'Spectator',
            isSpectator: true,
            score: 0
          });
          setIsSpectating(true);
          setLoading(false);
          toast({ title: "👁️ Watching match..." });
        }
      });

    channelRef.current = channel;
  };

  // Timer for spectator view
  useEffect(() => {
    if (!gameState.isActive || gameState.timeLeft <= 0) return;

    const timer = setInterval(() => {
      setGameState(prev => ({
        ...prev,
        timeLeft: Math.max(0, prev.timeLeft - 1)
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.isActive, gameState.timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const sortedPlayers = [...gameState.players].sort((a, b) => b.score - a.score);

  const cleanup = () => {
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current);
      channelRef.current = null;
    }
    setIsSpectating(false);
    setRoomCodeInput('');
    setGameState({ isActive: false, timeLeft: 0, players: [] });
    setSpectatorCount(0);
  };

  useEffect(() => {
    if (!isOpen) {
      cleanup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Eye className="w-4 h-4" />
          Spectate
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            Spectator Mode
          </DialogTitle>
        </DialogHeader>

        {!isSpectating ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter a room code to watch a multiplayer match in real-time.
            </p>
            <Input
              placeholder="Enter room code"
              value={roomCodeInput}
              onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
              maxLength={6}
              className="text-center text-2xl tracking-widest uppercase"
            />
            <Button onClick={joinAsSpectator} disabled={loading} className="w-full">
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
              Watch Match
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Live indicator */}
            <div className="flex items-center justify-center gap-2">
              <Radio className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-red-500 font-medium">LIVE</span>
              <Badge variant="secondary" className="ml-2">
                <Eye className="w-3 h-3 mr-1" />
                {spectatorCount} watching
              </Badge>
            </div>

            {/* Timer */}
            {gameState.isActive && (
              <Card className="p-4 text-center bg-primary/10">
                <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                  <Clock className="w-6 h-6" />
                  {formatTime(gameState.timeLeft)}
                </div>
              </Card>
            )}

            {/* Waiting message */}
            {!gameState.isActive && gameState.players.length > 0 && (
              <Card className="p-4 text-center">
                <p className="text-muted-foreground">
                  Waiting for game to start...
                </p>
              </Card>
            )}

            {/* No players message */}
            {gameState.players.length === 0 && (
              <Card className="p-4 text-center">
                <Users className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground">
                  No players in room yet
                </p>
              </Card>
            )}

            {/* Player scores */}
            {gameState.players.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Players ({gameState.players.length})
                </p>
                {sortedPlayers.map((player, index) => (
                  <div 
                    key={player.id} 
                    className={`flex items-center gap-2 p-3 rounded-lg transition-all ${
                      index === 0 ? 'bg-yellow-500/20 border border-yellow-500/50' : 'bg-muted'
                    }`}
                  >
                    <span className="w-6 text-center font-bold">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </span>
                    <span className="flex-1">{player.name}</span>
                    {player.isHost && <Badge variant="outline" className="text-xs">Host</Badge>}
                    <div className="flex items-center gap-1 font-bold">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      {player.score}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Game over */}
            {!gameState.isActive && gameState.timeLeft === 0 && sortedPlayers.length > 0 && sortedPlayers[0].score > 0 && (
              <div className="text-center py-4">
                <Trophy className="w-12 h-12 mx-auto mb-2 text-yellow-500" />
                <h3 className="text-xl font-bold">Game Over!</h3>
                <p className="text-muted-foreground">
                  Winner: {sortedPlayers[0]?.name}
                </p>
              </div>
            )}

            <Button variant="outline" onClick={() => setIsOpen(false)} className="w-full">
              Leave Spectator Mode
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
