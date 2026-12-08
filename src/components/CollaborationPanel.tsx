import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Users, Copy, Check, Link2, UserCircle } from 'lucide-react';
import { toast } from 'sonner';

interface Collaborator {
  id: string;
  email?: string;
  status: 'online' | 'offline';
  lastSeen?: number;
}

interface CollaborationPanelProps {
  experimentId: string;
  onPresenceChange?: (collaborators: Collaborator[]) => void;
}

export const CollaborationPanel = ({ experimentId, onPresenceChange }: CollaborationPanelProps) => {
  const { user } = useAuth();
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [copied, setCopied] = useState(false);
  const [roomCode, setRoomCode] = useState('');

  const generateRoomCode = () => {
    return `${experimentId.slice(0, 4)}-${Date.now().toString(36)}`.toUpperCase();
  };

  useEffect(() => {
    if (!experimentId || !user) return;

    const code = generateRoomCode();
    setRoomCode(code);

    // Set up real-time presence channel
    const channel = supabase.channel(`experiment:${experimentId}`)
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState();
        const users = Object.values(state).flat() as Array<Record<string, unknown>>;
        const collabs: Collaborator[] = users.map(u => ({
          id: typeof u.user_id === 'string' ? u.user_id : 'unknown',
          email: typeof u.email === 'string' ? u.email : undefined,
          status: 'online' as const,
          lastSeen: Date.now()
        }));
        setCollaborators(collabs);
        onPresenceChange?.(collabs);
      })
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        const presence = newPresences[0] as Record<string, unknown> | undefined;
        toast.success(`${typeof presence?.email === 'string' ? presence.email : 'Someone'} joined`);
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        const presence = leftPresences[0] as Record<string, unknown> | undefined;
        toast.info(`${typeof presence?.email === 'string' ? presence.email : 'Someone'} left`);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({
            user_id: user.id,
            email: user.email,
            online_at: new Date().toISOString()
          });
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [experimentId, user]);

  const copyLink = () => {
    const link = `${window.location.origin}/collab/${roomCode}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Collaboration link copied!');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Users className="w-4 h-4" />
        <h3 className="font-semibold">Collaboration</h3>
        <Badge variant="secondary" className="ml-auto">
          {collaborators.length} online
        </Badge>
      </div>

      <div className="p-3 bg-muted rounded-lg space-y-3">
        <p className="text-sm text-muted-foreground">Share this link to invite collaborators:</p>
        <div className="flex gap-2">
          <Input
            value={`${window.location.origin}/collab/${roomCode}`}
            readOnly
            className="text-xs"
          />
          <Button size="sm" onClick={copyLink}>
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium">Active Collaborators</p>
        <ScrollArea className="h-[150px]">
          <div className="space-y-2">
            {collaborators.map((collab) => (
              <div
                key={collab.id}
                className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg"
              >
                <UserCircle className="w-6 h-6 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">
                    {collab.email || 'Anonymous'}
                    {collab.id === user?.id && ' (You)'}
                  </p>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500" />
              </div>
            ))}
            {collaborators.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No collaborators yet. Share the link above to invite others!
              </p>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};
