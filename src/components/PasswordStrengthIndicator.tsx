import { useMemo } from 'react';
import { cn } from '@/lib/utils';

interface PasswordStrengthIndicatorProps {
  password: string;
}

interface StrengthResult {
  score: number;
  label: string;
  color: string;
  feedback: string[];
}

export function getPasswordStrength(password: string): StrengthResult {
  const feedback: string[] = [];
  let score = 0;

  if (password.length === 0) {
    return { score: 0, label: '', color: '', feedback: [] };
  }

  // Length checks
  if (password.length >= 6) score += 1;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  
  if (password.length < 6) {
    feedback.push('At least 6 characters required');
  } else if (password.length < 8) {
    feedback.push('Consider using 8+ characters');
  }

  // Character variety checks
  if (/[a-z]/.test(password)) score += 1;
  else feedback.push('Add lowercase letters');
  
  if (/[A-Z]/.test(password)) score += 1;
  else feedback.push('Add uppercase letters');
  
  if (/[0-9]/.test(password)) score += 1;
  else feedback.push('Add numbers');
  
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;
  else feedback.push('Add special characters');

  // Normalize score to 0-4
  const normalizedScore = Math.min(4, Math.floor(score / 1.75));

  const labels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
  const colors = [
    'bg-destructive',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-emerald-500',
    'bg-green-600'
  ];

  return {
    score: normalizedScore,
    label: labels[normalizedScore],
    color: colors[normalizedScore],
    feedback: feedback.slice(0, 2) // Show max 2 suggestions
  };
}

export const PasswordStrengthIndicator = ({ password }: PasswordStrengthIndicatorProps) => {
  const strength = useMemo(() => getPasswordStrength(password), [password]);

  if (!password) return null;

  return (
    <div className="space-y-2 mt-2">
      {/* Strength bars */}
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={cn(
              'h-1.5 flex-1 rounded-full transition-all duration-300',
              index <= strength.score ? strength.color : 'bg-muted'
            )}
          />
        ))}
      </div>
      
      {/* Label and feedback */}
      <div className="flex items-center justify-between text-xs">
        <span className={cn(
          'font-medium',
          strength.score <= 1 ? 'text-destructive' :
          strength.score === 2 ? 'text-yellow-600 dark:text-yellow-500' :
          'text-emerald-600 dark:text-emerald-500'
        )}>
          {strength.label}
        </span>
        {strength.feedback.length > 0 && (
          <span className="text-muted-foreground">
            {strength.feedback[0]}
          </span>
        )}
      </div>
    </div>
  );
};
