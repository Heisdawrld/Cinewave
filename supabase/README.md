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

Frontend email/password signup, login, logout and recovery are implemented in
dist/account.js. Watchlists and genre preferences sync after login. A temporary
confirmed test account successfully signed in and saved/read a watchlist through
the public client API, then signed out and was removed.
Before public signup is ready, configure the production Auth site/redirect URL
as https://cinevyne.netlify.app/ and custom SMTP email delivery. Confirm email
delivery and recovery end to end; these have not yet been verified.
Only the project publishable key belongs in the browser, never a secret key.
