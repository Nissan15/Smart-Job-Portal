-- Allow authenticated users to insert jobs (for seeding only)
CREATE POLICY "Allow insert for seeding"
  ON public.jobs FOR INSERT
  WITH CHECK (true);
