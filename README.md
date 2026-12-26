# DeveloperSpace website

A responsive, multi-page marketing website for a small-business web design studio. It uses plain HTML, CSS, and JavaScript; there is no build step or package installation.

## Workspace app

Open `app.html` to use the responsive PWA workspace. It includes an admin/client role switch, project delivery tracking, client records, proposals, a lead pipeline, team management, and installable desktop/mobile behavior. Demo changes are stored in browser `localStorage`; authentication, database storage, invoicing, and server-side email delivery are not included in the static demo.

## Run it

Open `index.html` in a browser, or serve this folder with any static web server. The site can be deployed to Netlify, Vercel, GitHub Pages, or a regular web host. Keep the HTML, CSS, and JavaScript files together.

## Make it yours

- **Business name and contact details:** The current business name is DeveloperSpace. The contact email and phone number are in `contact.html`, repeated in the footers, and the email destination is also set in `script.js`.
- **Text and SEO:** Edit the page content and each page’s `<title>` and meta description directly in its HTML file.
- **Quotes and website types:** Public package prices have been removed. The homepage, `pricing.html`, and contact page direct visitors to request a quote. Edit the quote copy in those HTML files.
- **Portfolio, demos, and case studies:** Edit the `projects` array near the top of `script.js`. Each entry supplies a sample business, demo headline and content, website style, challenge, solution, and sample results. The work grid, `demo.html?project=...` previews, and `case-study.html?project=...` pages are generated from this data. The homepage's first three featured demo cards are configured separately in `homepageFeatured` and link to the `Convention_Hall`, `Dental_clinic`, and `Gym` folders. Keep these demo folders and their assets in the site root so the relative links continue to work locally and after deployment. Replace all sample content and metrics before publishing.
- **Images:** Replace the Unsplash image URLs in `script.js` and `styles.css` with your own optimized, appropriately licensed images. The homepage hero illustration is drawn with CSS in `styles.css`.
- **Colors and fonts:** Update the CSS custom properties at the start of `styles.css`. Google Fonts are optional; system fonts are provided as fallbacks.

## Contact form

Fixed WhatsApp and email icon buttons appear at the bottom-right of every page, including the sample demo pages. The floating email icon opens a Gmail compose window addressed to DeveloperSpace, avoiding reliance on the visitor having a mail app configured. The contact form also offers a `mailto:` option for the visitor’s default email app, Gmail in the browser, WhatsApp, or both. Each draft includes their selected website type and project scope. The `wa.me` link opens WhatsApp when available or its web flow otherwise. Visitors must review and press Send; a static website cannot send messages in the background.

For automatic email delivery, connect the form to your own serverless function or a form service. Automatic WhatsApp delivery requires a WhatsApp Business API integration. Keep credentials and secret API keys on the server, never in browser code.

## Notes

Portfolio names, demo copy, project outcomes, and metrics are illustrative placeholders. Replace them before publishing. Images and Google Fonts load from their respective providers.
