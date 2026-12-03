# CINEVYNE database

Hosted project: `cinevyne-prod`
Project reference: `cnopgpexsrvkurbptcuo`
Organization: Heisdawrld's Org
Region: eu-west-1

The account migration has been applied to this hosted project. It contains
profiles, taste_preferences, watchlist and playback_progress. Every table has
row-level security and authenticated ownership policies. Anonymous access is
revoked. A private trigger initializes a profile and preferences on signup.

Verification: Supabase security advisors returned no findings. A rolled-back
two-user SQL test verified watchlist isolation and rejected a cross-user insert.
The test left no users or movie records behind.

Frontend authentication and cloud synchronization are not connected yet.
Before enabling public signup, configure the production Auth site/redirect URL
and email delivery, then test signup, confirmation, login, recovery and logout.
Only the project publishable key belongs in the browser, never a secret key.
