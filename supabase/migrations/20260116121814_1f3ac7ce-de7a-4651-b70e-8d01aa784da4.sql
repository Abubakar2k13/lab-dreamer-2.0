-- Create leaderboard table for Infinite Mode
CREATE TABLE public.infinite_mode_leaderboard (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Anonymous Scientist',
  discovery_count INTEGER NOT NULL DEFAULT 0,
  total_combinations INTEGER NOT NULL DEFAULT 0,
  rarest_discovery TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create unique constraint on user_id
CREATE UNIQUE INDEX idx_leaderboard_user_id ON public.infinite_mode_leaderboard(user_id);

-- Create index for sorting by discovery count
CREATE INDEX idx_leaderboard_discovery_count ON public.infinite_mode_leaderboard(discovery_count DESC);

-- Enable RLS
ALTER TABLE public.infinite_mode_leaderboard ENABLE ROW LEVEL SECURITY;

-- Everyone can view the leaderboard
CREATE POLICY "Anyone can view leaderboard"
ON public.infinite_mode_leaderboard
FOR SELECT
USING (true);

-- Users can insert their own entry
CREATE POLICY "Users can insert their own leaderboard entry"
ON public.infinite_mode_leaderboard
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own entry
CREATE POLICY "Users can update their own leaderboard entry"
ON public.infinite_mode_leaderboard
FOR UPDATE
USING (auth.uid() = user_id);

-- Enable realtime for leaderboard
ALTER PUBLICATION supabase_realtime ADD TABLE public.infinite_mode_leaderboard;

-- Create trigger for updated_at
CREATE TRIGGER update_leaderboard_updated_at
BEFORE UPDATE ON public.infinite_mode_leaderboard
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();