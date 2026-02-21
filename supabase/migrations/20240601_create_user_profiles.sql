-- 2024-06-01: Create user_profiles table for registration
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id),
    username text NOT NULL UNIQUE,
    email text NOT NULL UNIQUE,
    phone text,
    role text NOT NULL DEFAULT 'user',
    created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Policy: users can select their own profile
CREATE POLICY "Allow select own profile" ON public.user_profiles
    FOR SELECT USING (auth.uid() = id);

-- Policy: users can insert their own profile (after sign‑up)
CREATE POLICY "Allow insert own profile" ON public.user_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Policy: admins can select all
CREATE POLICY "Admin can select all" ON public.user_profiles
    FOR SELECT USING (EXISTS (SELECT 1 FROM public.user_profiles WHERE id = auth.uid() AND role = 'admin'));

-- Policy: admins can update any
CREATE POLICY "Admin can update all" ON public.user_profiles
    FOR UPDATE USING (EXISTS (SELECT 1 FROM public.user_profiles WHERE id = auth.uid() AND role = 'admin'));
