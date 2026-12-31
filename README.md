# Surya Global Minerals website

## Upload to GitHub
Upload the contents of this folder (not the ZIP file itself) into the root of your GitHub repository. `index.html` must be at the repository root.

## Cloudflare Pages settings
- Framework preset: None
- Build command: leave empty
- Build output directory: `/` (or leave blank if the dashboard accepts the root directory)
- Deploy the repository.

## Before publishing
1. Open `js/config.js`.
2. Replace `91XXXXXXXXXX` with the business WhatsApp number, including country code and digits only. Example format: `919876543210`.
3. Create a Formspree form at https://formspree.io/ and replace `REPLACE_WITH_YOUR_FORM_ID` in `js/config.js` with the form ID. Also update the same placeholder in `contact.html` only if you use the HTML form action; the included JavaScript reads the endpoint from `config.js`.
4. Replace illustrative photos and product descriptions with the client's actual product images and confirmed details.
5. Review all business claims and contact details with the client.

This is a static catalogue/enquiry website. It does not take online payments or maintain inventory. Form submissions are sent through Formspree after its endpoint is configured.
