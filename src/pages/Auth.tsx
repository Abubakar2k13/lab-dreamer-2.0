import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlaskConical, UserCircle, Mail, KeyRound, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { PasswordStrengthIndicator, getPasswordStrength } from '@/components/PasswordStrengthIndicator';
import { Checkbox } from '@/components/ui/checkbox';

const emailSchema = z.string().email('Invalid email address');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');

const getErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof Error) return error.message;
  if (typeof error === 'object' && error !== null && 'message' in error && typeof error.message === 'string') {
    return error.message;
  }
  return fallback;
};

// Guest mode storage key
const GUEST_MODE_KEY = 'guest-mode-active';

export const isGuestMode = () => localStorage.getItem(GUEST_MODE_KEY) === 'true';

export const clearGuestData = () => {
  localStorage.removeItem(GUEST_MODE_KEY);
  localStorage.removeItem('scientific-experiments');
  localStorage.removeItem('guest-experiments');
};

const Auth = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isPasswordReset, setIsPasswordReset] = useState(false);
  const [showEmailVerificationReminder, setShowEmailVerificationReminder] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Check for password reset flow
  useEffect(() => {
    const isReset = searchParams.get('reset') === 'true';
    if (isReset) {
      setIsPasswordReset(true);
    }

    // Listen for auth state changes to detect password recovery event
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordReset(true);
      }
    });

    return () => subscription.unsubscribe();
  }, [searchParams]);

  const handlePasswordUpdate = async () => {
    try {
      setLoading(true);
      
      if (password !== confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }

      passwordSchema.parse(password);

      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (error) throw error;
      
      toast.success('Password updated successfully!');
      setIsPasswordReset(false);
      setPassword('');
      setConfirmPassword('');
      navigate('/');
    } catch (error: unknown) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        toast.error(getErrorMessage(error, 'Failed to update password'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: unverifiedEmail,
        options: {
          emailRedirectTo: `${window.location.origin}/`
        }
      });
      
      if (error) throw error;
      toast.success('Verification email sent! Please check your inbox.');
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Failed to resend verification email'));
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    try {
      setLoading(true);
      emailSchema.parse(email);
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth?reset=true`,
      });
      
      if (error) throw error;
      toast.success('Password reset email sent! Check your inbox.');
      setShowForgotPassword(false);
    } catch (error: unknown) {
      if (error instanceof z.ZodError) {
        toast.error('Please enter a valid email address');
      } else {
        toast.error(getErrorMessage(error, 'Failed to send reset email'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (type: 'signup' | 'signin') => {
    try {
      setLoading(true);

      // Validate inputs
      emailSchema.parse(email);
      passwordSchema.parse(password);

      if (type === 'signup') {
        const redirectUrl = `${window.location.origin}/`;
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirectUrl
          }
        });
        
        if (error) throw error;
        toast.success('Account created! Please check your email to verify your account.');
        setUnverifiedEmail(email);
        setShowEmailVerificationReminder(true);
      } else {
        // Configure session persistence based on remember me
        if (!rememberMe) {
          // For non-remembered sessions, we'll let Supabase handle it normally
          // but the session will expire when browser closes
        }
        
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        if (error) throw error;
        // Clear any guest data when signing in with real account
        clearGuestData();
        toast.success('Signed in successfully!');
        navigate('/');
      }
    } catch (error: unknown) {
      const message = getErrorMessage(error, 'Authentication failed');
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else if (message.includes('already registered')) {
        toast.error('This email is already registered. Please sign in instead.');
      } else if (message.includes('Email not confirmed')) {
        setUnverifiedEmail(email);
        setShowEmailVerificationReminder(true);
        toast.error('Please verify your email before signing in.');
      } else {
        toast.error(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGuestMode = () => {
    // Set guest mode flag
    localStorage.setItem(GUEST_MODE_KEY, 'true');
    toast.success('Welcome, Guest! Your experiments will be saved locally.', {
      description: 'Warning: Logging out will delete all your work!'
    });
    // Force a page reload to ensure AuthContext picks up the new state
    window.location.href = '/';
  };

  // Password Reset Form
  if (isPasswordReset) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <KeyRound className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="text-center">
              <CardTitle className="text-2xl">Reset Password</CardTitle>
              <CardDescription>Enter your new password below</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <PasswordStrengthIndicator password={password} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-destructive">Passwords do not match</p>
              )}
            </div>
            <Button
              className="w-full"
              onClick={handlePasswordUpdate}
              disabled={loading || getPasswordStrength(password).score < 2 || password !== confirmPassword}
            >
              {loading ? 'Updating...' : 'Update Password'}
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => {
                setIsPasswordReset(false);
                navigate('/auth');
              }}
            >
              Back to Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Email Verification Reminder
  if (showEmailVerificationReminder) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="text-center">
              <CardTitle className="text-2xl">Verify Your Email</CardTitle>
              <CardDescription>We've sent a verification link to your email</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="bg-primary/10 border-primary/30">
              <Mail className="h-4 w-4" />
              <AlertDescription>
                Please check <strong>{unverifiedEmail}</strong> for a verification link.
                Click the link to activate your account.
              </AlertDescription>
            </Alert>
            
            <div className="text-center text-sm text-muted-foreground">
              <p>Didn't receive the email?</p>
              <p className="text-xs mt-1">Check your spam folder or request a new link below.</p>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={handleResendVerification}
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Resend Verification Email'}
            </Button>
            
            <Button
              variant="ghost"
              className="w-full"
              onClick={() => setShowEmailVerificationReminder(false)}
            >
              Back to Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <FlaskConical className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="text-center">
            <CardTitle className="text-2xl">Welcome</CardTitle>
            <CardDescription>Sign in to your account or create a new one</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="signin" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="signin" className="space-y-4">
              {showForgotPassword ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="reset-email">Email</Label>
                    <Input
                      id="reset-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <Button
                    className="w-full"
                    onClick={handleForgotPassword}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => setShowForgotPassword(false)}
                  >
                    Back to Sign In
                  </Button>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">Email</Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">Password</Label>
                    <Input
                      id="signin-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember-me"
                        checked={rememberMe}
                        onCheckedChange={(checked) => setRememberMe(checked === true)}
                      />
                      <Label htmlFor="remember-me" className="text-sm font-normal cursor-pointer">
                        Remember me
                      </Label>
                    </div>
                    <Button
                      variant="link"
                      className="px-0 h-auto text-sm"
                      onClick={() => setShowForgotPassword(true)}
                    >
                      Forgot password?
                    </Button>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => handleEmailAuth('signin')}
                    disabled={loading}
                  >
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </>
              )}
            </TabsContent>

            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
                <PasswordStrengthIndicator password={password} />
              </div>
              <Button
                className="w-full"
                onClick={() => handleEmailAuth('signup')}
                disabled={loading || getPasswordStrength(password).score < 2}
              >
                {loading ? 'Creating account...' : 'Sign Up'}
              </Button>
            </TabsContent>
          </Tabs>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleGuestMode}
              disabled={loading}
            >
              <UserCircle className="w-4 h-4 mr-2" />
              Continue as Guest
            </Button>
            
            <Alert variant="destructive" className="bg-destructive/10 border-destructive/30">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-xs">
                Guest mode stores data locally. <strong>Logging out will permanently delete all your experiments!</strong>
              </AlertDescription>
            </Alert>
          </div>
          <p className="text-center text-xs leading-relaxed text-muted-foreground">
            By creating an account, you acknowledge the <Link className="underline underline-offset-2 hover:text-foreground" to="/terms">Terms of Service</Link> and <Link className="underline underline-offset-2 hover:text-foreground" to="/privacy">Privacy Policy</Link>.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
