# Smartworld One DXP — SEO-ready GitHub Pages website

This is an independent project-information and enquiry landing page for:
`https://saurabhsippy91.github.io/smartworld-one-dxp/`

## Files to upload

Upload **all files in this folder** directly into the repository root (the same level as `README.md`):

- `index.html` — page content, SEO title/description, canonical URL, Open Graph/Twitter metadata and JSON-LD structured data
- `style.css` — responsive styling
- `script.js` — mobile navigation and WhatsApp enquiry form
- `robots.txt` — crawler access rules and sitemap location
- `sitemap.xml` — canonical homepage URL
- `favicon.svg` — browser tab icon
- `social-preview.svg` — social sharing preview graphic
- `README.md` — these instructions

## Publish/update on GitHub

1. Open https://github.com/saurabhsippy91/smartworld-one-dxp
2. Click **Add file → Upload files**.
3. Upload the files listed above. Make sure `index.html` is in the repository root, not inside another folder.
4. Scroll down and click **Commit changes**.
5. Open **Settings → Pages**. Keep **Deploy from a branch**, branch `main`, folder `/(root)`.
6. Wait for GitHub Pages to finish publishing.
7. Open the website in a private/incognito window and check the homepage, navigation, styles and WhatsApp enquiry form.

## Google Search Console setup

1. Open https://search.google.com/search-console/
2. Select the URL-prefix property:
   `https://saurabhsippy91.github.io/smartworld-one-dxp/`
3. If the property is not verified, choose **HTML file** verification. Download Google's exact verification file and upload that file unchanged into this same repository root. Do not rename it or paste its contents into `index.html`.
4. Open the exact verification URL shown by Google in a browser. It should load successfully. Then click **Verify** in Search Console.
5. In Search Console, open **Sitemaps** and submit:
   `sitemap.xml`
6. Open **URL Inspection**, enter the homepage URL, run **Test Live URL**, and select **Request Indexing** if available.
7. Check **Pages / Indexing** and **Performance** over the following weeks for indexing issues and search queries.

## Important SEO notes

- The sitemap currently contains the homepage only because this is a one-page website. If you add separate pages later, add their canonical URLs to `sitemap.xml`.
- GitHub Pages uses a shared `github.io` domain. You can still be indexed, but you have less control over branding and domain reputation than with a custom domain.
- Search Console submission does not guarantee indexing or ranking. Rankings depend on competition, content quality, relevance, links, user experience and other signals.
- The canonical URL, sitemap and Open Graph URLs are set to the GitHub Pages address above. If the GitHub username or repository name changes, update all matching URLs in `index.html`, `robots.txt` and `sitemap.xml`.
- Do not create fake reviews, fake business addresses, or unsupported ratings. Structured data is limited to WebPage and Place and does not claim an official developer relationship.
- Use approved, original project photographs/renderings where you have permission. The current design uses illustrative images; replace them before running paid campaigns if required.
- Verify every project claim, configuration, amenity, approval, RERA detail, price and availability against current official documents. Keep the independent-site disclaimer visible.
- Add a clear privacy notice and confirm the appropriate consent wording before collecting or using personal data for marketing.

## Enquiry behaviour

The enquiry form opens WhatsApp to **+91 95821 41145** with the visitor's entered details prefilled. The visitor must press Send in WhatsApp. This static site does not store submissions or send email notifications.
