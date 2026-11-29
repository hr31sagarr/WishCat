-- WishCat Supabase Schema
-- Run this in your Supabase SQL Editor

-- Cards table
CREATE TABLE IF NOT EXISTS public.cards (
  id TEXT PRIMARY KEY,
  receiver_name TEXT NOT NULL,
  age_or_years INTEGER CHECK (age_or_years >= 1),
  message TEXT NOT NULL,
  occasion TEXT NOT NULL DEFAULT 'general',
  tone TEXT,
  photo_urls TEXT[] DEFAULT '{}',
  sender_name TEXT,
  theme_color TEXT DEFAULT '#f97316',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.cards ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read cards (for sharing)
CREATE POLICY IF NOT EXISTS "Allow public read cards"
  ON public.cards FOR SELECT TO anon, authenticated
  USING (true);

-- Allow anyone to insert cards (anon/publishable key is enough)
CREATE POLICY IF NOT EXISTS "Allow public insert cards"
  ON public.cards FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Storage bucket for card photos
INSERT INTO storage.buckets (id, name, public)
  VALUES ('card-photos', 'card-photos', true)
  ON CONFLICT DO NOTHING;

-- Allow anyone to upload to the bucket
CREATE POLICY IF NOT EXISTS "Allow public upload card photos"
  ON storage.objects FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'card-photos');

-- Allow anyone to view photos
CREATE POLICY IF NOT EXISTS "Allow public view card photos"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'card-photos');
