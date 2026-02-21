-- 2024-06-02: Add location column to user_profiles
ALTER TABLE public.user_profiles ADD COLUMN IF NOT EXISTS location text;
