import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Users, Play, Clock, Trophy, Zap, Copy, Check, Loader2, Crown } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { playSoundIfEnabled, triggerHapticIfEnabled } from '@/lib/soundEffects';

interface Player {
  id: string;
  name: string;
  score: number;
  isHost: boolean;
}

interface MultiplayerModeProps {
  onStartGame: (roomId: string, timeLimit: number) => void;
  currentScore: number;
}

const TIME_OPTIONS = [
  { value: 60, label: '1 min' },
  { value: 180, label: '3 min' },
  { value: 300, label: '5 min' },
];

export const MultiplayerMode = ({ onStartGame, currentScore }: MultiplayerModeProps) => {
  const { user, isGuest } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'menu' | 'create' | 'join' | 'lobby' | 'playing' | 'results'>('menu');
  const [roomCode, setRoomCode] = useState('');
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [timeLimit, setTimeLimit] = useState(180);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isHost, setIsHost] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const createRoom = async () => {
    if (!playerName.trim()) {
      toast({ title: "Enter your name", variant: "destructive" });
      return;
    }

    setLoading(true);
    const code = generateRoomCode();
    setRoomCode(code);
    setIsHost(true);
    
    const playerId = user?.id || `guest_${Date.now()}`;
    const newPlayer: Player = {
      id: playerId,
      name: playerName.trim(),
      score: 0,
      isHost: true
    };
    
    setPlayers([newPlayer]);
    
    // Set up presence channel
    const channel = supabase.channel(`multiplayer:${code}`, {
      config: { presence: { key: playerId } }
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const playerList = Object.values(state).flat().map((p) => {
          const player = p as Record<string, unknown>;
          return { id: typeof player.id === 'string' ? player.id : '', name: typeof player.name === 'string' ? player.name : 'Player', score: typeof player.score === 'number' ? player.score : 0, isHost: player.isHost === true };
        });
        setPlayers(playerList);
      })
      .on('broadcast', { event: 'game_start' }, ({ payload }) => {
        setGameStarted(true);
        setTimeLeft(payload.timeLimit);
        setMode('playing');
        onStartGame(code, payload.timeLimit);
        playSoundIfEnabled('achievement');
        triggerHapticIfEnabled('success');
      })
      .on('broadcast', { event: 'score_update' }, ({ payload }) => {
        setPlayers(prev => prev.map(p => 
          p.id === payload.playerId ? { ...p, score: payload.score } : p
        ));
      })
      .on('broadcast', { event: 'game_end' }, () => {
        setMode('results');
        playSoundIfEnabled('achievement');
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            id: playerId,
            name: playerName.trim(),
            score: 0,
            isHost: true
          });
        }
      });

    channelRef.current = channel;
    setMode('lobby');
    setLoading(false);
  };

  const joinRoom = async () => {
    if (!playerName.trim() || !roomCodeInput.trim()) {
      toast({ title: "Enter your name and room code", variant: "destructive" });
      return;
    }

    setLoading(true);
    const code = roomCodeInput.toUpperCase();
    setRoomCode(code);
    setIsHost(false);

    const playerId = user?.id || `guest_${Date.now()}`;
    const newPlayer: Player = {
      id: playerId,
      name: playerName.trim(),
      score: 0,
      isHost: false
    };

    const channel = supabase.channel(`multiplayer:${code}`, {
      config: { presence: { key: playerId } }
    });

    channel
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const playerList = Object.values(state).flat().map((p) => {
          const player = p as Record<string, unknown>;
          return { id: typeof player.id === 'string' ? player.id : '', name: typeof player.name === 'string' ? player.name : 'Player', score: typeof player.score === 'number' ? player.score : 0, isHost: player.isHost === true };
        });
        setPlayers(playerList);
      })
      .on('broadcast', { event: 'game_start' }, ({ payload }) => {
        setGameStarted(true);
        setTimeLeft(payload.timeLimit);
        setMode('playing');
        onStartGame(code, payload.timeLimit);
        playSoundIfEnabled('achievement');
        triggerHapticIfEnabled('success');
      })
      .on('broadcast', { event: 'score_update' }, ({ payload }) => {
        setPlayers(prev => prev.map(p => 
          p.id === payload.playerId ? { ...p, score: payload.score } : p
        ));
      })
      .on('broadcast', { event: 'game_end' }, () => {
        setMode('results');
        playSoundIfEnabled('achievement');
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            id: playerId,
            name: playerName.trim(),
            score: 0,
            isHost: false
          });
        }
      });

    channelRef.current = channel;
    setMode('lobby');
    setLoading(false);
  };

  const startGame = async () => {
    if (!channelRef.current || !isHost) return;

    await channelRef.current.send({
      type: 'broadcast',
      event: 'game_start',
      payload: { timeLimit }
    });
  };

  // Update score in real-time
  useEffect(() => {
    if (!channelRef.current || !gameStarted) return;

    const playerId = user?.id || `guest_${Date.now()}`;
    channelRef.current.send({
      type: 'broadcast',
      event: 'score_update',
      payload: { playerId, score: currentScore }
    });
  }, [currentScore, gameStarted, user?.id]);

  // Timer
  useEffect(() => {
    if (mode !== 'playing' || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          if (isHost && channelRef.current) {
            channelRef.current.send({
              type: 'broadcast',
              event: 'game_end',
              payload: {}
            });
          }
          setMode('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [mode, timeLeft, isHost]);

  const copyRoomCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({ title: "Room code copied!" });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  const cleanup = () => {
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current);
      channelRef.current = null;
    }
    setMode('menu');
    setPlayers([]);
    setRoomCode('');
    setRoomCodeInput('');
    setGameStarted(false);
    setTimeLeft(0);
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
          <Users className="w-4 h-4" />
          Multiplayer
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            {mode === 'results' ? 'Game Results' : 'Multiplayer Mode'}
          </DialogTitle>
        </DialogHeader>

        {mode === 'menu' && (
          <div className="space-y-4">
            <Input
              placeholder="Your display name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-4">
              <Button onClick={() => setMode('create')} className="h-24 flex-col gap-2">
                <Play className="w-6 h-6" />
                Create Room
              </Button>
              <Button variant="outline" onClick={() => setMode('join')} className="h-24 flex-col gap-2">
                <Users className="w-6 h-6" />
                Join Room
              </Button>
            </div>
            {isGuest && (
              <p className="text-xs text-muted-foreground text-center">
                Sign in to track multiplayer stats
              </p>
            )}
          </div>
        )}

        {mode === 'create' && (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Time Limit</label>
              <div className="flex gap-2">
                {TIME_OPTIONS.map(opt => (
                  <Button
                    key={opt.value}
                    variant={timeLimit === opt.value ? 'default' : 'outline'}
                    onClick={() => setTimeLimit(opt.value)}
                    className="flex-1"
                  >
                    {opt.label}
                  </Button>
                ))}
              </div>
            </div>
            <Button onClick={createRoom} disabled={loading} className="w-full">
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Create Room
            </Button>
            <Button variant="ghost" onClick={() => setMode('menu')} className="w-full">
              Back
            </Button>
          </div>
        )}

        {mode === 'join' && (
          <div className="space-y-4">
            <Input
              placeholder="Enter room code"
              value={roomCodeInput}
              onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
              maxLength={6}
              className="text-center text-2xl tracking-widest uppercase"
            />
            <Button onClick={joinRoom} disabled={loading} className="w-full">
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Join Room
            </Button>
            <Button variant="ghost" onClick={() => setMode('menu')} className="w-full">
              Back
            </Button>
          </div>
        )}

        {mode === 'lobby' && (
          <div className="space-y-4">
            <Card className="p-4 text-center">
              <p className="text-sm text-muted-foreground mb-2">Room Code</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-mono font-bold tracking-widest">{roomCode}</span>
                <Button variant="ghost" size="icon" onClick={copyRoomCode}>
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Share this code with friends to join
              </p>
            </Card>

            <div>
              <p className="text-sm font-medium mb-2">Players ({players.length})</p>
              <div className="space-y-2">
                {players.map(player => (
                  <div key={player.id} className="flex items-center gap-2 p-2 bg-muted rounded-lg">
                    {player.isHost && <Crown className="w-4 h-4 text-yellow-500" />}
                    <span className="flex-1">{player.name}</span>
                    {player.isHost && <Badge variant="secondary">Host</Badge>}
                  </div>
                ))}
              </div>
            </div>

            {isHost && (
              <Button 
                onClick={startGame} 
                disabled={players.length < 2}
                className="w-full"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Game ({formatTime(timeLimit)})
              </Button>
            )}
            
            {!isHost && (
              <p className="text-center text-muted-foreground text-sm">
                Waiting for host to start the game...
              </p>
            )}
          </div>
        )}

        {mode === 'playing' && (
          <div className="space-y-4">
            <Card className="p-4 text-center bg-primary/10">
              <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                <Clock className="w-6 h-6" />
                {formatTime(timeLeft)}
              </div>
            </Card>

            <div className="space-y-2">
              {sortedPlayers.map((player, index) => (
                <div 
                  key={player.id} 
                  className={`flex items-center gap-2 p-3 rounded-lg ${
                    index === 0 ? 'bg-yellow-500/20 border border-yellow-500/50' : 'bg-muted'
                  }`}
                >
                  <span className="w-6 text-center font-bold">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                  </span>
                  <span className="flex-1">{player.name}</span>
                  <div className="flex items-center gap-1 font-bold">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    {player.score}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Keep making discoveries! Scores update in real-time.
            </p>
          </div>
        )}

        {mode === 'results' && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
              <h3 className="text-2xl font-bold">Game Over!</h3>
            </div>

            <div className="space-y-2">
              {sortedPlayers.map((player, index) => (
                <div 
                  key={player.id} 
                  className={`flex items-center gap-2 p-3 rounded-lg ${
                    index === 0 ? 'bg-yellow-500/20 border border-yellow-500/50' : 'bg-muted'
                  }`}
                >
                  <span className="w-8 text-center text-xl">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                  </span>
                  <span className="flex-1 font-medium">{player.name}</span>
                  <div className="flex items-center gap-1 font-bold text-lg">
                    <Zap className="w-5 h-5 text-yellow-500" />
                    {player.score}
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={() => setIsOpen(false)} className="w-full">
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
