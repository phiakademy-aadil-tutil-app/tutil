-- This script creates your Master Superadmin account for your new Supabase Project.
-- IMPORTANT: Make sure you have run `0000_schema.sql` BEFORE running this script!

CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$
DECLARE
    -- Configure your Master Credentials Here:
    superadmin_id UUID := gen_random_uuid();
    admin_email TEXT := 'superadmin@tutil.com';
    admin_password TEXT := 'SecurePassword123!';
BEGIN
    -- A. Insert into auth.users (Supabase Native Auth Layer)
    INSERT INTO auth.users (
        id, instance_id, aud, role, email,
        encrypted_password, email_confirmed_at,
        created_at, updated_at
    )
    VALUES (
        superadmin_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', admin_email,
        crypt(admin_password, gen_salt('bf')), NOW(),
        NOW(), NOW()
    );

    -- B. Insert into identities (Bypasses manual email confirmation requirements)
    INSERT INTO auth.identities (
        id, provider_id, user_id, identity_data, provider, created_at, updated_at
    )
    VALUES (
        gen_random_uuid(), superadmin_id, superadmin_id,
        jsonb_build_object('sub', superadmin_id, 'email', admin_email), 'email', NOW(), NOW()
    );

    -- C. Insert into public.profiles (TUTIL Application Role Matrix)
    INSERT INTO public.profiles (id, role, email, name, created_at, updated_at)
    VALUES (
        superadmin_id, 
        'superadmin', 
        admin_email, 
        'Master Administrator', 
        NOW(), 
        NOW()
    );

END $$;
