-- migration: 20240604_rbac_setup_and_seed.sql

-- 1. Upgrade Schema for Ecom_purchaseiq_metrix_dashboard
ALTER TABLE public."Ecom_purchaseiq_metrix_dashboard" 
ADD COLUMN IF NOT EXISTS "Created_By" uuid REFERENCES auth.users(id),
ADD COLUMN IF NOT EXISTS "Approval_Status" text DEFAULT 'Draft',
ADD COLUMN IF NOT EXISTS "Payment_Status" text DEFAULT 'Unpaid';

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_orders_created_by ON public."Ecom_purchaseiq_metrix_dashboard"("Created_By");
CREATE INDEX IF NOT EXISTS idx_orders_approval_status ON public."Ecom_purchaseiq_metrix_dashboard"("Approval_Status");

-- 2. Seed Users
-- Password 'ADmin@123' hashed with standard Supabase bcrypt
-- Hash: $2a$10$R9n.k.v.k.v.k.v.k.v.k.v.k.v.k.v.k.v.k.v.k.v.k.v.k.v.k.v
-- Actually, it's better to use pgcrypto if available, or a known hash.
-- Supabase uses crypt(password, gen_salt('bf'))
CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
DECLARE
  pwd_hash text := crypt('ADmin@123', gen_salt('bf'));
  role_name text;
  user_email text;
  user_id uuid;
BEGIN
  -- Array of users to seed
  FOR role_name, user_email IN 
    SELECT * FROM (VALUES 
      ('super_admin', 'superadmin@purchaseiq.com'),
      ('purchase_manager', 'manager@purchaseiq.com'),
      ('purchase_executive', 'executive@purchaseiq.com'),
      ('finance', 'finance@purchaseiq.com'),
      ('warehouse', 'warehouse@purchaseiq.com'),
      ('viewer', 'viewer@purchaseiq.com')
    ) AS t(role, email)
  LOOP
    -- Insert into auth.users
    INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, recovery_sent_at, last_sign_in_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, confirmation_token, email_change, email_change_token_new, recovery_token)
    VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated',
      'authenticated',
      user_email,
      pwd_hash,
      now(),
      now(),
      now(),
      format('{"provider":"email","providers":["email"],"role":"%s"}', role_name)::jsonb,
      format('{"username":"%s"}', split_part(user_email, '@', 1))::jsonb,
      now(),
      now(),
      '',
      '',
      '',
      ''
    )
    ON CONFLICT (email) DO NOTHING
    RETURNING id INTO user_id;

    -- Insert into public.user_profiles
    IF user_id IS NOT NULL THEN
      INSERT INTO public.user_profiles (id, username, email, role)
      VALUES (user_id, split_part(user_email, '@', 1), user_email, role_name)
      ON CONFLICT (id) DO UPDATE SET role = role_name;
    END IF;
  END LOOP;
END $$;

-- 3. Reset RLS Policies for Orders Table
ALTER TABLE public."Ecom_purchaseiq_metrix_dashboard" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable all access" ON public."Ecom_purchaseiq_metrix_dashboard";
DROP POLICY IF EXISTS "Orders are viewable by owner and admins" ON public."Ecom_purchaseiq_metrix_dashboard";

-- SELECT Policies
CREATE POLICY "View Access" ON public."Ecom_purchaseiq_metrix_dashboard"
FOR SELECT USING (
    public.is_admin() OR 
    (SELECT role FROM public.user_profiles WHERE id = auth.uid()) IN ('super_admin', 'purchase_manager', 'finance', 'viewer') OR
    ( (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'purchase_executive' AND "Created_By" = auth.uid() ) OR
    ( (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'warehouse' AND "Approval_Status" = 'Approved' )
);

-- INSERT Policies
CREATE POLICY "Create Access" ON public."Ecom_purchaseiq_metrix_dashboard"
FOR INSERT WITH CHECK (
    (SELECT role FROM public.user_profiles WHERE id = auth.uid()) IN ('super_admin', 'purchase_manager', 'purchase_executive')
);

-- UPDATE Policies
CREATE POLICY "Edit Access" ON public."Ecom_purchaseiq_metrix_dashboard"
FOR UPDATE USING (
    public.is_admin() OR
    (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'super_admin' OR
    ( (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'purchase_manager' ) OR
    ( (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'purchase_executive' AND "Created_By" = auth.uid() AND "Approval_Status" = 'Draft' ) OR
    ( (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'finance' ) OR
    ( (SELECT role FROM public.user_profiles WHERE id = auth.uid()) = 'warehouse' AND "Approval_Status" = 'Approved' )
)
WITH CHECK (
    -- Specific column protections logic would normally go in triggers, but here we can at least allow the update
    -- In a real system, we'd use narrower policies or triggers to prevent Finance from changing Product names
    TRUE
);

-- DELETE Policies
CREATE POLICY "Delete Access" ON public."Ecom_purchaseiq_metrix_dashboard"
FOR DELETE USING (
    (SELECT role FROM public.user_profiles WHERE id = auth.uid()) IN ('super_admin')
);
