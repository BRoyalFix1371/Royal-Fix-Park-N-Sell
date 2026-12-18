# Royal Fix Park-N-Sell

**Hannibal, Missouri · December 18, 2026**  
This folder is the complete static website. Open [index.html](index.html) to preview it. The site runs without a build step or third-party libraries. Keep the files and folders together.

## Update an existing GitHub site

1. Extract the website ZIP. Open the folder that contains `index.html`, `style.css`, `app.js`, `config.js`, `fonts` and `icons`.
2. Open the repository's existing publishing folder on the branch used for the website. If you keep custom files or a domain configuration, preserve them. Keep customer information, completed forms and operator materials private.
3. Select **Add file** and then **Upload files**. Drag all the extracted website contents into that folder. Keep `index.html` at the top of the publishing folder and preserve the `fonts` and `icons` subfolders.
4. Check the changed files and commit them. Review older copies of forms in the repository. The three downloads below are the current seller documents.
5. If using GitHub Pages, check **Settings → Pages** for the branch and folder being served. For a new static site, use **Deploy from a branch** and select the branch and folder containing `index.html`. Check visibility before you publish.
6. Open the published address in a fresh browser window. Check **Rates**, **Seller Forms**, the phone link and **Check Availability**. Try one service and check the inquiry preview. Test all three PDFs.

[GitHub file uploads](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [GitHub Pages settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Seller documents

- [Weekly rates](Royal-Fix-Park-N-Sell-Weekly-Rates.pdf)
- [Weekly rental and autopay agreement](Royal-Fix-Park-N-Sell-Weekly-Autopay-Agreement.pdf) · Four-page fillable draft for Missouri legal review
- [Lot rules](Royal-Fix-Park-N-Sell-Lot-Rules.pdf)

Lot rent is $50 per week. If an item is unsold after week one, week two of lot rent is free. Optional detailing, marketing and mechanic services cost $100 each, billed once and separately from rent. The rate sheet and agreement contain the card fee and midweek terms.

## What the site does

A visitor can call, get directions, prepare an inquiry with a vehicle, preferred start date and optional services, download the forms or create a printable sign. The visitor chooses when to send an inquiry. The website does not reserve spaces, collect card numbers, enroll anyone in autopay or charge cards. Arrange weekly autopay through the business's secure payment provider.

## Maintain the site

- `index.html` contains the page text, rates, service choices, FAQs, downloads and link preview metadata.
- `config.js` contains the contact name, phone and map address. Update location text in `index.html`, the three PDFs and the preview artwork whenever those details change.
- `app.js` controls the mobile menu, vehicle guidance, inquiry message and sign generator. If pricing changes, update the inquiry, page, PDFs and promotional material together.
- `style.css` controls the desktop and mobile layouts. The logo, local fonts, licenses, icons and images are included.

This GitHub export is separate from the private hosted copy. Updating one does not change the other.
