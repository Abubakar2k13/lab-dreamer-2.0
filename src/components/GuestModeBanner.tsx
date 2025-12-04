import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const GuestModeBanner = () => {
  const { isGuest } = useAuth();
  const [dismissed, setDismissed] = useState(false);
  const navigate = useNavigate();

  if (!isGuest || dismissed) return null;

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2">
      <div className="container flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span className="text-amber-700 dark:text-amber-300">
            <strong>Guest Mode:</strong> Your data is stored locally and will be lost if you sign out.
          </span>
          <Button 
            variant="link" 
            size="sm" 
            className="text-amber-600 dark:text-amber-400 p-0 h-auto"
            onClick={() => navigate('/auth')}
          >
            Create an account to save permanently
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 w-6 p-0 text-amber-600"
          onClick={() => setDismissed(true)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
