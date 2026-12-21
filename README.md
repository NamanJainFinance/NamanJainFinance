# Naman Jain — Personal Research Portfolio

Static responsive portfolio website for free hosting on Cloudflare Pages.

## Files
- `index.html` — homepage, profile, research listing, writing, toolkit and contact
- `motherson.html` — Motherson project detail page with tabs for overview, one-pager and report
- `styles.css` — visual design and responsive layout
- `projects.js` — research project listing data
- `script.js` — mobile navigation and working SIP, CAGR and EMI calculators
- `assets/` — portrait and Motherson PDF source documents

## Add a research project
Edit the `projects` array in `projects.js` to add/remove cards. Create a dedicated project HTML page for detailed tabs and documents.

## Add the Motherson financial model later
When the model is ready, add its file to `assets/` and add a new tab and panel to `motherson.html` with a model download link and a brief methodology note.

## Free deployment
Upload the folder contents to a GitHub repository and connect it to Cloudflare Pages. For this plain static site, leave the build command empty and set the output directory to the repository root.
