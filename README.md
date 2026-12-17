# Royal Fix Park-N-Sell

This is the editable website for Royal Fix Park-N-Sell in Hannibal, Missouri. It uses HTML, CSS and JavaScript. It requires no build step, account keys or package installation.

## Upload to GitHub

1. Extract the ZIP on your computer.
2. Create an empty repository at [GitHub](https://github.com/new). Choose Private to keep the source restricted. Leave the option to add a README off because this folder already includes one.
3. Open the repository’s upload link. For a repository with files, select **Add file** and then **Upload files**.
4. Drag the files and folders inside the extracted folder into GitHub together. Keep both the `fonts` and `icons` folders intact.
5. Commit the changes. Check that `index.html` appears on the first screen of the repository alongside `style.css`, `app.js` and `config.js`.

See [GitHub’s file upload instructions](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository).

## Preview the site

Open `index.html` for a quick look. To test all browser features, run the following from the extracted folder with Python installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) and press Ctrl+C in the terminal when done.

## Edit the site

- `index.html` contains the page text, navigation, questions and links to the two PDF downloads.
- `config.js` contains the contact name, phone and map address. If the address changes, also update the location text and metadata in `index.html`. Update the contact details on the PDFs and social preview image separately.
- `style.css` controls the appearance and mobile layout.
- `app.js` handles the inquiry text, category guidance, mobile menu and printable sign. The inquiry tool lets visitors call or copy a message. It does not process reservations or payments.
- `wordmark.svg` and `icon.svg` contain the logo. Keep the images, vehicle icons and font license files with the site.
- The agreement is a blank fillable draft. Keep completed customer forms out of the repository.

## Hosting

The site files are at the repository root. Use that directory as the publishing folder on a static host. Uploading these files to GitHub does not update the existing hosted site or change its privacy settings. This export contains the website files only and has no hosting credentials or Git history.
