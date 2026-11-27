# Jubilant Childcare Center LLC — website

Complete, custom, 5-page static website with a clean welcoming rainbow-inspired layout. Uses the **user-supplied Jubilant logo**; all additional photos are clearly illustrative stock images. CSS and JS are local.

## Getting started

This project is intentionally dependency-free. Use `npm run dev` to run the local web server at `http://localhost:5173/`. Use `npm run build` to generate the `dist/` production folder and `npm run preview` to preview it. No external npm packages are required. Do not open `index.html` with `file://` because asset paths are root-relative.

Vercel settings: Framework preset **Other**, Build command `npm run build`, Output Directory `dist`, root directory containing this `package.json`.

## Pages
Home, Programs, Our Story, FAQs, Contact. All pages use native HTML with a shared CSS/JS file and have a direct Facebook page link (with inline Facebook SVG) in the footer. Contact page includes the social link too.

## Content rules
- Licensed capacity is NOT shown on any public page.
- Facebook link sourced from the user's master sheet; visually/name matched but direct page ownership could not be independently confirmed due Facebook access restrictions.
- No Instagram profile was available in the master sheet; none added.
- Directory hours displayed with an explicit confirmation note.
- Director name is documented in the audit but omitted from promotional claims pending independent verification.
- Stock photographs are illustrative and do not purport to show the center.

## Production checklist
1. Confirm Facebook profile ownership, hours, email, director, and current programs.
2. Add a real-domain sitemap.xml after the production URL is known (none is shipped with a placeholder domain).
3. Check website in mobile and desktop browsers, ensure external photos load.
4. Publish after final content owner review.

## Redesign (2026-11-27)
- Replaced editorial homepage with spacious childcare-focused sections and better typography.
- Original user-uploaded logo used unchanged, upright, in the header and hero (right side), and footer.
- All five pages keep the Facebook SVG link, contact details, and original navigation.
- No licensed capacity published.
