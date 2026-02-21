-- 2024-06-03: Fix RLS Infinite Recursion in user_profiles
-- This migration replaces problematic recursive policies with a helper function.

-- 1. Create a helper function to check admin status
-- SECURITY DEFINER allows the function to bypass RLS policies on the table it checks
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Drop existing problematic policies
DROP POLICY IF EXISTS "Allow select own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Admin can select all" ON public.user_profiles;
DROP POLICY IF EXISTS "Admin can update all" ON public.user_profiles;
DROP POLICY IF EXISTS "Allow insert own profile" ON public.user_profiles;

-- 3. Create new optimized policies
-- Policy: users can select their own profile OR admins can select all
CREATE POLICY "Profiles are viewable by owner and admins" ON public.user_profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());

-- Policy: users can insert their own profile (after sign‑up)
CREATE POLICY "Users can insert their own profile" ON public.user_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Policy: users can update their own profile OR admins can update any
CREATE POLICY "Profiles are updatable by owner and admins" ON public.user_profiles
    FOR UPDATE USING (auth.uid() = id OR public.is_admin());
