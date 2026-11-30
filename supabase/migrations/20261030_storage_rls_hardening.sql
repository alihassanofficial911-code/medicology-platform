-- Migration: Storage RLS Hardening for Videos & Attachments
-- Created: 2026-10-30
-- Description: Enforces strict admin-only policies for INSERT, UPDATE, DELETE on storage.objects

DO $$
BEGIN
  -- 1. Ensure public can only SELECT from videos and attachments buckets
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Public Access for Videos & Attachments'
  ) THEN
    CREATE POLICY "Public Access for Videos & Attachments"
    ON storage.objects FOR SELECT
    TO public
    USING (bucket_id IN ('videos', 'attachments'));
  END IF;

  -- 2. Restrict INSERT to Admin accounts only
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Admin Insert Policy for Videos and Attachments'
  ) THEN
    CREATE POLICY "Admin Insert Policy for Videos and Attachments"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
      bucket_id IN ('videos', 'attachments') AND (
        (auth.jwt() ->> 'role') = 'admin' OR
        auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
      )
    );
  END IF;

  -- 3. Restrict UPDATE to Admin accounts only
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Admin Update Policy for Videos and Attachments'
  ) THEN
    CREATE POLICY "Admin Update Policy for Videos and Attachments"
    ON storage.objects FOR UPDATE
    TO authenticated
    USING (
      bucket_id IN ('videos', 'attachments') AND (
        (auth.jwt() ->> 'role') = 'admin' OR
        auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
      )
    )
    WITH CHECK (
      bucket_id IN ('videos', 'attachments') AND (
        (auth.jwt() ->> 'role') = 'admin' OR
        auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
      )
    );
  END IF;

  -- 4. Restrict DELETE to Admin accounts only
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'storage' AND tablename = 'objects' AND policyname = 'Admin Delete Policy for Videos and Attachments'
  ) THEN
    CREATE POLICY "Admin Delete Policy for Videos and Attachments"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (
      bucket_id IN ('videos', 'attachments') AND (
        (auth.jwt() ->> 'role') = 'admin' OR
        auth.uid() IN (SELECT id FROM public.profiles WHERE role = 'admin')
      )
    );
  END IF;
END $$;
