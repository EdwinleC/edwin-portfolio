# Edwin Le Cointre · Portfolio

A single-page software engineering portfolio with a Counter-Strike section and links to three live projects. The source is HTML, CSS and a small JavaScript file. The local preview works offline apart from outbound links and the email form.

## Open in VS Code

1. Unzip the download and choose **File → Open Folder** in VS Code. Select `edwin-portfolio`.
2. Open `index.html` in a browser to preview changes. No Node, account, or extension required.
3. Edit your copy and project links in `index.html`, colors and layout in `style.css`, and the icon in `mark.svg`.

For a local HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and visit `http://127.0.0.1:8000`. Stop with Ctrl+C.

## Contact form setup

1. Create a free form at https://web3forms.com/ and verify the destination email. Start on Free; no paid features are required.
2. Copy the public Web3Forms form access key into the `access_key` field in `index.html`, replacing `YOUR_WEB3FORMS_ACCESS_KEY`. This is the public submission identifier, not a private dashboard password or API credential. Do not add your Gmail address or private keys to the source.
3. Serve the site locally using the preview command above. Send a short test from Let’s Talk and verify it arrived in the destination inbox. Repeat once from the published GitHub Pages URL before relying on the form.

The button stays disabled until a key is configured. Web3Forms handles submission processing and email delivery. Setup docs: https://docs.web3forms.com/getting-started/installation

## GitHub Pages

1. Review the bio, links and form endpoint for public use.
2. Commit the project files, including `.nojekyll` and `index.html`, to the root of a **new** repository on `main`.
3. In that repository, open **Settings → Pages**. Choose **Deploy from a branch**, then `main` and `/(root)`.
4. Open the resulting Pages URL and verify the Contact section and form delivery.

No build command is needed. The CSS, JavaScript and image paths are relative so the site works under a repository URL rather than only at the domain root. This local project has not been published.
