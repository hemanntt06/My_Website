# DeveloperSpace website

A responsive, multi-page marketing website for a small-business web design studio. It uses plain HTML, CSS, and JavaScript; there is no build step or package installation.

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

The contact form validates required fields in the browser and opens a pre-filled email to `developerspace@gmail.com`. This works without a server, but depends on the visitor having an email app configured; the page displays the email address as a fallback.

For direct form delivery, connect the form to a trusted form service or your own serverless function. In `script.js`, replace the `mailto:` submit handler with a `fetch()` request to that endpoint, and show success or error status only after receiving its response. Configure the destination address in that service; do not put email credentials or secret API keys in browser code.

## Notes

Portfolio names, demo copy, project outcomes, and metrics are illustrative placeholders. Replace them before publishing. Images and Google Fonts load from their respective providers.
