import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trophy, Medal, Crown, User, RefreshCw, Zap, Calendar, Clock, Infinity as InfinityIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

interface LeaderboardEntry {
  id: string;
  user_id: string;
  display_name: string;
  discovery_count: number;
  total_combinations: number;
  rarest_discovery: string | null;
  updated_at: string;
}

interface LeaderboardProps {
  currentDiscoveryCount: number;
  totalCombinations: number;
  rarestDiscovery?: string;
}

type TimeFilter = 'daily' | 'weekly' | 'alltime';

export const Leaderboard = ({ currentDiscoveryCount, totalCombinations, rarestDiscovery }: LeaderboardProps) => {
  const { user, isGuest } = useAuth();
  const { toast } = useToast();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [displayName, setDisplayName] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [userEntry, setUserEntry] = useState<LeaderboardEntry | null>(null);
  const [userRank, setUserRank] = useState<number | null>(null);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('alltime');

  const getDateFilter = (filter: TimeFilter): Date | null => {
    const now = new Date();
    switch (filter) {
      case 'daily':
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
      case 'weekly':
        {
        const weekAgo = new Date(now);
        weekAgo.setDate(weekAgo.getDate() - 7);
        return weekAgo;
        }
      case 'alltime':
        return null;
    }
  };

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('infinite_mode_leaderboard')
        .select('*')
        .order('discovery_count', { ascending: false })
        .limit(50);

      const dateFilter = getDateFilter(timeFilter);
      if (dateFilter) {
        query = query.gte('updated_at', dateFilter.toISOString());
      }

      const { data, error } = await query;

      if (error) throw error;
      
      const typedData = (data || []) as LeaderboardEntry[];
      setEntries(typedData);

      if (user) {
        const userEntryData = typedData.find(e => e.user_id === user.id);
        setUserEntry(userEntryData || null);
        
        if (userEntryData) {
          const rank = typedData.findIndex(e => e.user_id === user.id) + 1;
          setUserRank(rank);
        } else {
          setUserRank(null);
        }
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateScore = async () => {
    if (!user || isGuest) {
      toast({
        title: "Login Required",
        description: "Sign in to submit your score to the leaderboard",
        variant: "destructive"
      });
      return;
    }

    const nameToUse = displayName.trim() || userEntry?.display_name || 'Anonymous Scientist';
    
    try {
      const { error } = await supabase
        .from('infinite_mode_leaderboard')
        .upsert({
          user_id: user.id,
          display_name: nameToUse,
          discovery_count: currentDiscoveryCount,
          total_combinations: totalCombinations,
          rarest_discovery: rarestDiscovery || null
        }, {
          onConflict: 'user_id'
        });

      if (error) throw error;

      toast({
        title: "Score Updated!",
        description: `Your score of ${currentDiscoveryCount} discoveries has been submitted.`
      });

      setDisplayName('');
      fetchLeaderboard();
    } catch (error) {
      console.error('Error updating score:', error);
      toast({
        title: "Error",
        description: "Failed to update score. Please try again.",
        variant: "destructive"
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeaderboard();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, timeFilter]);

  useEffect(() => {
    if (!isOpen) return;

    const channel = supabase
      .channel('leaderboard-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'infinite_mode_leaderboard'
        },
        () => {
          fetchLeaderboard();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, timeFilter]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Medal className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 text-center font-medium text-muted-foreground">#{rank}</span>;
    }
  };

  const getFilterLabel = (filter: TimeFilter) => {
    switch (filter) {
      case 'daily': return 'Today';
      case 'weekly': return 'This Week';
      case 'alltime': return 'All Time';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Trophy className="w-4 h-4 mr-2" />
          Leaderboard
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Global Leaderboard
          </DialogTitle>
        </DialogHeader>

        {/* Time Filter Tabs */}
        <Tabs value={timeFilter} onValueChange={(v) => setTimeFilter(v as TimeFilter)}>
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="daily" className="gap-1">
              <Clock className="w-3 h-3" />
              <span className="hidden sm:inline">Today</span>
            </TabsTrigger>
            <TabsTrigger value="weekly" className="gap-1">
              <Calendar className="w-3 h-3" />
              <span className="hidden sm:inline">Week</span>
            </TabsTrigger>
            <TabsTrigger value="alltime" className="gap-1">
              <InfinityIcon className="w-5 h-5" />
              <span className="hidden sm:inline">All Time</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Your Score Section */}
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Your Score</span>
              {userRank && (
                <span className="text-sm bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                  Rank #{userRank}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 text-primary font-bold">
              <Zap className="w-4 h-4" />
              {currentDiscoveryCount}
            </div>
          </div>
          
          {!isGuest && user && (
            <div className="flex gap-2">
              <Input
                placeholder={userEntry?.display_name || "Your display name"}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="flex-1"
              />
              <Button onClick={updateScore} size="sm">
                Submit
              </Button>
            </div>
          )}
          
          {isGuest && (
            <p className="text-sm text-muted-foreground">
              Sign in to submit your score to the leaderboard
            </p>
          )}
        </Card>

        {/* Leaderboard List */}
        <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Trophy className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No entries for {getFilterLabel(timeFilter).toLowerCase()}</p>
              <p className="text-sm">Be the first!</p>
            </div>
          ) : (
            entries.map((entry, index) => {
              const rank = index + 1;
              const isCurrentUser = user && entry.user_id === user.id;
              
              return (
                <div
                  key={entry.id}
                  className={`flex items-center gap-3 p-3 rounded-lg ${
                    isCurrentUser ? 'bg-primary/10 border border-primary/20' : 'bg-muted/50'
                  }`}
                >
                  <div className="flex items-center justify-center w-8">
                    {getRankIcon(rank)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium truncate ${isCurrentUser ? 'text-primary' : ''}`}>
                      {entry.display_name}
                    </p>
                    {entry.rarest_discovery && (
                      <p className="text-xs text-muted-foreground truncate">
                        Rarest: {entry.rarest_discovery}
                      </p>
                    )}
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-1 font-bold">
                      <Zap className="w-4 h-4 text-yellow-500" />
                      {entry.discovery_count}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {entry.total_combinations} combos
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <Button variant="outline" size="sm" onClick={fetchLeaderboard} className="mt-2">
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </DialogContent>
    </Dialog>
  );
};
