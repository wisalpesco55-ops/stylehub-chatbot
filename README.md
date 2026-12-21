# StyleHub — GitHub Pages Edition

This edition runs entirely in the browser. It does not use Python, Flask, SQLite, Ollama, or a local server.

## Included
- Fashion catalogue and original product images
- Search, category filters, sorting, bilingual English/Urdu interface
- Rule-based chatbot (instant browser-side replies)
- Shopping cart and demo checkout
- Optional Google Sheets inquiry submission via Google Apps Script

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload **all files and folders inside** to the root of your existing `stylehub-chatbot` GitHub repository (not the ZIP itself).
3. In GitHub, open Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
5. Open the Pages URL shown there.

## Connect Google Sheets (optional)
1. Open your Google Sheet and create three tabs with these exact names: `Leads`, `Orders`, `Handoffs`.
2. In Extensions → Apps Script, replace the script with `google_apps_script.gs`.
3. In Apps Script → Project Settings → Script properties, add `SPREADSHEET_ID` with the ID from your Sheet URL.
4. Deploy → New deployment → Web app; Execute as **Me**; access **Anyone**. Authorize and copy the Web app URL ending in `/exec`.
5. Open `static/app.js` and replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL. Commit the change.

**Security note:** GitHub Pages is public and has no private server. The Apps Script endpoint in this demo is public and can be abused/spammed. Use test data only. Do not collect payment information, passwords, OTPs, or sensitive personal data. The browser cannot securely hide a secret token.

## Important limitations
- Chatbot replies are local rule-based responses, not a hosted generative AI model.
- There is no private admin dashboard or SQLite database. Google Sheets is the optional inquiry store.
- Prices, products, delivery estimates and policies are sample/demo information. No real payment or live inventory is connected.
