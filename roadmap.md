# Migration roadmap — Nempo.id (remix of garut-migration-hub-5)

## Done
- [x] Code migrated: routes, components, apps, assets, styles
- [x] Lovable Cloud enabled; 24 content tables created with row-level security and access grants
- [x] Missing tables created: `database/missing-tables.sql` (team identity, team workspace,
      client packages, worksheet settings/backups, page content, portfolio events,
      lomba registrations, donations, studio CMS/sales, rate-limit hits) — 33 public tables now
- [x] Missing database functions created: `hidden_portfolio_event_keys`, `is_team_manager`,
      `mask_nama`, `cek_donasi_bibit`, `peringkat_donasi_bibit`, `ringkasan_donasi_bibit`,
      `team_worksheet_snapshot`, `create_team_worksheet_backup`, `restore_team_worksheet_backup`,
      `ggs_receive_booking`, `open_team_client_package`
- [x] Build clean: `build OK` after the schema and generated types were regenerated
- [x] Admin CMS account works — signing in at /admin provisions it and opens the dashboard
- [x] Public pages open: home, /wedding-invitation, /lomba, /garut-beans, /team (login screen)

## Open
- [x] GGS home service cards embed the bundled pricelists; verified 8 cards per studio,
      photos, prices and booking forms on tablet/mobile, including failed service requests.
1. [x] Load bundled content: `database/site-content-seed.sql`, `database/team-base-prices-content.sql`,
      `database/tour-travel-content.sql`, `database/restore-after-remix.sql`
      Blocker: none — the tables they write to now exist; waiting for the user to approve content writes
2. [x] Create the storage buckets the app writes to: `yearbook-moments`, `team-documents`,
      `event-posters`, `lomba-pendaftaran` (none exist yet)
3. [x] Team workspace sign-in at /team verified end to end — it now opens the workspace
      (Anggota, Tugas, KPI, Dokumen, Diskusi, Acara, Penggajian, Data diri, Sertifikat,
      Penyusunan Paket, Cadangan) with no console or network errors
4. [ ] Import any production records and user accounts from the original project (no export received yet)
5. [ ] Publish the app
