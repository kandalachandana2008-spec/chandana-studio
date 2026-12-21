# CHANDANA — AI & Digital Studio

A self-contained, responsive portfolio built with plain HTML, CSS, and JavaScript. No build step, paid APIs, or runtime dependencies are required. It can be hosted on GitHub Pages.

## Run locally

Open `index.html` in a browser. For local server behavior, run a static HTTP server from this folder, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize before publishing

Edit the `CONTENT` object near the top of `script.js`:

- Add a verified email address to enable the contact form's email-app handoff.
- Add institution and expected graduation details only if you want to publish them.
- Add real social profile URLs under `socials`.
- Adjust `achievements` to keep the animated counters accurate. The default counters are zero years of professional experience, four projects featured on this site, and nine listed areas of exploration.
- Replace project `github` and `demo` values with verified HTTPS URLs. Empty values are intentionally shown as unavailable, never as broken links.

The resume button downloads a starter text resume containing only supplied information. Update its content in `setupResumeDownload()` with verified details before sharing.

### Profile photo

Replace the abstract profile card in `index.html` with a photo you have permission to publish, or add your own photo treatment using `assets/images/`.

### Projects

Project details live in the `projects` object in `script.js`; preview artwork is in `assets/images/`. The project write-ups are presented as explorations/concepts and should be updated to match the actual implementation before publication.

### Certificates

Place certificate images in `assets/certificates/`, then add verified records to the `certificates` array in `script.js`:

```js
{
  title: "Certificate title",
  issuer: "Issuing organization",
  category: "AI Tools",
  date: "2025",
  image: "assets/certificates/your-certificate.jpg"
}
```

Supported categories: `AI Tools`, `Prompt Engineering`, `Digital Marketing`, `SEO`, `Affiliate Marketing`, and `Website Development`. Only add certificates actually earned.

### Contact

Without an email address configured, the form validates and downloads an enquiry text file locally; it does not transmit information. With a valid `CONTENT.email`, it prepares a message in the visitor's default email application. There is no backend.

## Included interactions

- Responsive mobile navigation, scroll progress, floating navigation, and reduced-motion support.
- Dark/light theme preference saved locally.
- Typing hero, skill constellation, project filters and detail dialogs.
- Offline predefined-question “Chandana AI” studio guide (no external AI/API).
- Keyboard command palette: `Ctrl+K` / `⌘K`.
- Client enquiry form, downloadable editable starter resume, and optional visitor-enabled interface sounds.

## Publish on GitHub Pages

1. Push this folder's contents to a GitHub repository.
2. In **Settings → Pages**, choose the branch and root folder (or the folder containing `index.html`).
3. Save and wait for GitHub Pages to publish the static site.

All local asset references are relative, so the site works from a project subpath.
