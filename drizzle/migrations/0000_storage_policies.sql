CREATE POLICY "Admins manage posters and lomba files" ON storage.objects FOR ALL TO authenticated
USING (bucket_id IN ('event-posters','lomba-pendaftaran','yearbook-moments') AND (select public.has_role((select auth.uid()), 'admin'::public.app_role)))
WITH CHECK (bucket_id IN ('event-posters','lomba-pendaftaran','yearbook-moments') AND (select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Team members manage team documents" ON storage.objects FOR ALL TO authenticated
USING (bucket_id = 'team-documents' AND EXISTS (SELECT 1 FROM public.team_members t WHERE t.user_id = (select auth.uid()) AND t.active))
WITH CHECK (bucket_id = 'team-documents' AND EXISTS (SELECT 1 FROM public.team_members t WHERE t.user_id = (select auth.uid()) AND t.active));