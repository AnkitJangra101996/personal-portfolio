-- Run this in your Supabase SQL Editor to create the resume_downloads table

CREATE TABLE IF NOT EXISTS public.resume_downloads (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    downloaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.resume_downloads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (so anyone can submit the form without logging in)
CREATE POLICY "Allow anonymous inserts" ON public.resume_downloads
    FOR INSERT
    TO anon
    WITH CHECK (true);

-- Only authenticated users (you) can view the downloads
CREATE POLICY "Allow authenticated reads" ON public.resume_downloads
    FOR SELECT
    TO authenticated
    USING (true);
