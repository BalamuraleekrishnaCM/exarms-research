# EXARMS Research Dashboard

Private development repository. The frontend uses Google OAuth and the Sheets API with read-only scope. Google Drive sharing permissions enforce data access; never publish the spreadsheet or embed records. Only share the sheet with approved accounts. Initial intended administrator: balamuraleekrishnacm@gmail.com (actual Drive permissions must be verified). No app-level admin or separate allowlist is implemented.

## Deployment
1. Obtain company authorization for personal hosting.
2. In Google Cloud enable Sheets API and configure OAuth consent and a Web application OAuth client. Add https://balamuraleekrishnacm.github.io as authorized JavaScript origin. Add approved test users if applicable.
3. Set clientId in config.js (OAuth client ID is public, never include a client secret).
4. Verify spreadsheet sharing is restricted to approved Google accounts. Existing authorized sheet users can also access this app; do not revoke existing access without approval.
5. Enable GitHub Pages from main/root if plan supports private repositories. Otherwise use approved hosting.
6. Test approved and unapproved accounts, live counts, search, and sign-out. No research records are cached persistently.

Daily research automation updates the source sheet independently. Reload and sign in to fetch current records. No deployment or browser tests have yet been performed.