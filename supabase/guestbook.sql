-- Supabase Schema for Guestbook
-- Run this in Supabase SQL editor to create the table and security policies.

CREATE TABLE IF NOT EXISTS public.guestbook_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT,
    message TEXT NOT NULL,
    website TEXT,
    github TEXT,
    linkedin TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'))
);

-- Enable Row Level Security
ALTER TABLE public.guestbook_entries ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert, but the status column is FORCED to 'pending'
-- This prevents a malicious user from inserting an 'approved' entry directly.
CREATE POLICY "Allow public insert with forced pending status" ON public.guestbook_entries
    FOR INSERT
    TO anon
    WITH CHECK (status = 'pending');

-- Policy: Public can only view approved entries
CREATE POLICY "Allow public select approved" ON public.guestbook_entries
    FOR SELECT
    TO anon
    USING (status = 'approved');

-- Policy: Authenticated admin users can manage entries (approve/reject)
-- Uncomment and configure with your admin user IDs or role after setting up Supabase Auth.
-- CREATE POLICY "Allow admin all" ON public.guestbook_entries
--     FOR ALL
--     TO authenticated
--     USING (true)
--     WITH CHECK (true);
