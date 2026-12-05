# Migration roadmap — Nempo.id (remix of garut-migration-hub-5)

## Done
- [x] Code migrated: routes, components, apps, assets, styles
- [x] Lovable Cloud enabled; 24 content tables created with row-level security and access grants
- [x] Admin CMS account works — signing in at /admin provisions it and opens the dashboard
- [x] Public pages open: home, /wedding-invitation, /lomba, /garut-beans, /team (login screen)

## Open
- [ ] Create the tables the app code reads but the database lacks (draft in `database/missing-tables.sql`)
      Blocker: none — waiting for the user to pick the next step
- [ ] Load bundled content: `database/site-content-seed.sql`, `database/team-base-prices-content.sql`,
      `database/tour-travel-content.sql`, `database/restore-after-remix.sql`
      Blocker: depends on the missing tables existing first (they write to `team_base_prices`,
      `page_content`, `portfolio_events`, `profiles`, `team_members`, `ggs_cms`)
- [ ] Create the storage buckets the app writes to: `yearbook-moments`, `team-documents`,
      `event-posters`, `lomba-pendaftaran` (none exist yet)
- [ ] Verify the team workspace sign-in at /team end to end after the tables exist
- [ ] Import any production records and user accounts from the original project (no export received yet)
- [ ] Publish the app

## Known broken
- /team sign-in fails with "Login belum tersedia. Silakan coba lagi." because `team_members`
  (and `profiles`, `team_access_roles`) do not exist in the database.
