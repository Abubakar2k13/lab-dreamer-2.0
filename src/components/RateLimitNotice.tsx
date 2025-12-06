import { useState, useEffect } from 'react';
import { AlertCircle, Clock } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface RateLimitNoticeProps {
  retryAfter: number; // seconds until retry is allowed
  onExpire?: () => void;
}

export const RateLimitNotice = ({ retryAfter, onExpire }: RateLimitNoticeProps) => {
  const [secondsLeft, setSecondsLeft] = useState(retryAfter);

  useEffect(() => {
    if (secondsLeft <= 0) {
      onExpire?.();
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, onExpire]);

  if (secondsLeft <= 0) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) {
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    return `${secs}s`;
  };

  return (
    <Alert variant="destructive" className="bg-destructive/10 border-destructive/30">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle className="flex items-center gap-2">
        Rate Limit Reached
        <span className="flex items-center gap-1 text-sm font-normal bg-destructive/20 px-2 py-0.5 rounded-full">
          <Clock className="h-3 w-3" />
          {formatTime(secondsLeft)}
        </span>
      </AlertTitle>
      <AlertDescription className="text-sm">
        You've made too many requests. Please wait before trying again.
      </AlertDescription>
    </Alert>
  );
};
