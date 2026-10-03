-- ==========================================================
-- WishCat Supabase Schema & Security Setup
-- Execute this SQL in your Supabase Project SQL Editor
-- ==========================================================

-- 1. Create Cards Table
CREATE TABLE IF NOT EXISTS public.cards (
  id VARCHAR(16) PRIMARY KEY,
  occasion VARCHAR(20) NOT NULL CHECK (occasion IN ('birthday', 'anniversary')),
  receiver_name VARCHAR(60) NOT NULL,
  relation VARCHAR(20) NOT NULL DEFAULT 'friend',
  age_or_years INT CHECK (age_or_years IS NULL OR (age_or_years >= 1 AND age_or_years <= 120)),
  birthday_date VARCHAR(20),
  message TEXT NOT NULL,
  tone VARCHAR(20) NOT NULL CHECK (tone IN ('funny', 'emotional', 'roast')),
  cat_id VARCHAR(20) NOT NULL CHECK (cat_id IN ('judging', 'party', 'sleepy')),
  frame_id VARCHAR(20) NOT NULL CHECK (frame_id IN ('polaroid', 'neon', 'sparkle', 'floral')),
  photo_path TEXT,
  photo_paths JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '30 days')
);

-- Index for quick lookups and expiration sweeps
CREATE INDEX IF NOT EXISTS idx_cards_id ON public.cards (id);
CREATE INDEX IF NOT EXISTS idx_cards_expires_at ON public.cards (expires_at);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;

-- Allow public read of cards (receiver page access without login)
CREATE POLICY "Allow public read single card"c
ON public.cards
FOR SELECT
USING (true);

-- Deny public direct inserts/updates/deletes (only server actions / route handlers with service role key can write)
CREATE POLICY "Allow service role full control"
ON public.cards
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 3. Storage Bucket for Card Photos
-- Create the public bucket 'card-photos' if not already created
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'card-photos',
  'card-photos',
  true,
  5242880, -- 5 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Public read policy for photos
CREATE POLICY "Public photos access"
ON storage.objects
FOR SELECT
USING (bucket_id = 'card-photos');

-- Service role write policy for photos
CREATE POLICY "Service role photo upload"
ON storage.objects
FOR INSERT
TO service_role
WITH CHECK (bucket_id = 'card-photos');

CREATE POLICY "Service role photo delete"
ON storage.objects
FOR DELETE
TO service_role
USING (bucket_id = 'card-photos');

-- 4. Automatic 30-Day Cleanup Function
CREATE OR REPLACE FUNCTION delete_expired_cards()
RETURNS INTEGER AS $$
DECLARE
  deleted_count INTEGER;
BEGIN
  DELETE FROM public.cards
  WHERE expires_at < NOW();
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
