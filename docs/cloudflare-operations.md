# Cloudflare operations

The Worker is `grmatl-web` and the production database is `grm-production`. The `main` branch deployment workflow builds the site and deploys the Worker. The existing YouTube key is stored in the Worker and retained across deployments. Resend, session-signing, and Cloudflare deployment credentials are stored as GitHub Actions secrets.

The database backup workflow runs every six hours and can also be started manually from GitHub Actions. It exports the database to SQL, encrypts it with AES-256, and uploads an encrypted artifact retained for 90 days. The repository is public, so do not upload an unencrypted database or print the temporary export download URL in workflow logs. Cloudflare D1 Time Travel provides another recovery option within the account's retention period.

The backup passphrase is saved in macOS Keychain as **GRM D1 Backup Recovery Key** and in the GitHub Actions secret `DATABASE_BACKUP_PASSPHRASE`. Keep an additional copy in a secure password manager that is available if this Mac is lost. Without the passphrase, the encrypted backups cannot be restored.

To recover from an encrypted artifact:

1. Download the desired `grm-database-...` artifact from a successful backup workflow run.
2. Retrieve the passphrase from the secure recovery copy or macOS Keychain. Decrypt the artifact with `gpg --output grm.sql --decrypt grm-database.sql.gpg` and enter the passphrase when prompted.
3. Create a new D1 database and import `grm.sql` with `wrangler d1 execute <new-database> --remote --file grm.sql`, using a Wrangler configuration that binds the new database.
4. Verify the restored records and application against that separate database before changing the production binding.

Supabase and the D1 database do not synchronize automatically. Before changing the public domain to Cloudflare, reconcile data written to Supabase since the last copy and verify the current public routes, admin login, notifications, deployment workflow, and a successful backup. Do not retire Supabase until the cutover and rollback plan have been verified.

While Supabase remains live, `backup-supabase-transition.yml` exports its six application tables hourly as encrypted SQL for the D1 schema. This is an application-data export, not a complete PostgreSQL backup: it does not include Supabase Auth, database roles, functions, or platform metadata. The separate D1 backup contains the migrated admin accounts. After the production cutover, this transition workflow can be disabled.
