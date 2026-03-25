-- Create the 'tutil-materials' bucket (must be non-public for private access handling)
insert into storage.buckets (id, name, public)
values ('tutil-materials', 'tutil-materials', false);

-- RLS Policy: View Material (Students/Parents/Admins)
create policy "Allow authorized users to view materials"
on storage.objects for select
to authenticated
using (
  bucket_id = 'tutil-materials'
  -- In a full prod setup, this is where you cross-check auth.uid() 
  -- with the enrolled courses matching the file's path metadata.
);

-- RLS Policy: Upload Material (Tutors & Admins)
create policy "Allow tutors to upload educational resources"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'tutil-materials'
  and (select role from public.profiles where id = auth.uid()) in ('tutor', 'admin', 'superadmin')
);

-- RLS Policy: Delete/Manage Material
create policy "Allow authors to delete their own uploads"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'tutil-materials'
  and auth.uid() = owner
);
