ROOT REVIVE WEBSITE

Files:
- index.html: website structure and content
- styles.css: visual design and responsive layout
- products.js: product information
- script.js: WhatsApp ordering and mobile navigation
- assets/: logo and product images extracted from the supplied Root Revive PDF

ORDERING
- WhatsApp: 0323 5151593 (international link format: +92 323 5151593)
- Instagram DM: https://www.instagram.com/rootrevive.hairoil/

DEPLOYMENT ON CLOUDFLARE PAGES (same free static-site setup):
1. Create a GitHub repository named root-revive.
2. Upload the contents of this folder to the repository root (not the folder itself).
3. In Cloudflare, go to Workers & Pages > Create > Pages > Connect to Git.
4. Select the root-revive repository and main branch.
5. Framework preset: None. Build command: leave blank. Build output directory: / (or .). Root directory: /.
6. Save and deploy. Cloudflare will provide the public .pages.dev website URL.

To change prices/sizes, edit products.js only (the page updates from it).
