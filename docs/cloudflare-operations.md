# Cloudflare operations

The public routes point to the `grmatl-web` Worker and its `grm-production` D1 database. The `main` branch deployment workflow builds the site and deploys that Worker. The existing YouTube key is stored in the Worker and retained across deployments. Resend, session-signing, and Cloudflare deployment credentials are stored as GitHub Actions secrets. The temporary `grmatl-transition` Worker's public addresses are disabled; that Worker and the Netlify deployment are retained for rollback, use Supabase, and must not receive form traffic without a reconciliation plan.

The public repository's database backup workflows are disabled because their encrypted artifacts are downloadable by readers of a public repository. Encrypted backups run in the private repository `fiifikrampah/grm-private-database-backups`: D1 every six hours and live Supabase application data every hour during the transition. Each is retained for 90 days. The first private backups were downloaded, decrypted, and restored in tests. Cloudflare D1 Time Travel provides another recovery option within the account's retention period.

The backup passphrase is saved in macOS Keychain as **GRM D1 Backup Recovery Key** and in the GitHub Actions secret `DATABASE_BACKUP_PASSPHRASE`. Keep an additional copy in a secure password manager that is available if this Mac is lost. Without the passphrase, the encrypted backups cannot be restored.

To recover from an encrypted artifact:

1. Download the desired `grm-database-...` artifact from a successful backup workflow run.
2. Retrieve the passphrase from the secure recovery copy or macOS Keychain. Decrypt the artifact with `gpg --output grm.sql --decrypt grm-database.sql.gpg` and enter the passphrase when prompted.
3. Create a new D1 database and import `grm.sql` with `wrangler d1 execute <new-database> --remote --file grm.sql`, using a Wrangler configuration that binds the new database.
4. Verify the restored records and application against that separate database before changing the production binding.

Supabase and the D1 database do not synchronize automatically. Do not switch traffic back to Supabase without reconciling submissions and Amen counts recorded in D1 since cutover. Keep the old Supabase data until the rollback period and recovery plan have been reviewed.

The Supabase transition workflow exports its six application tables as encrypted SQL for the D1 schema. This is an application-data export, not a complete PostgreSQL backup: it does not include Supabase Auth, database roles, functions, or platform metadata. The separate D1 backup contains the migrated admin accounts. While Supabase remains live, its private workflow supplies the scheduled application-data export.
