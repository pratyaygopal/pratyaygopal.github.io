# DevRaQ — GitHub Pages edition

A complete static website: 11 pages, responsive CSS, JavaScript interactions, and all image assets. No npm, framework, server, or build step is required to publish.

## Publish on GitHub Pages

1. Create a repository. Use `YOUR_USERNAME.github.io` for your main user site, or a name such as `devraq` for a project site. A public repository works with GitHub Free.
2. Extract this ZIP and upload the **contents of the `devraq-github-pages` folder** to the repository root. `index.html` must be at the root, not inside an extra folder. Include `.nojekyll` (it may be hidden in your file manager).
3. Commit the files to `main`.
4. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then **Save**.
5. Wait for the deployment to finish. GitHub displays the live URL in the Pages settings.

Your address will be `https://YOUR_USERNAME.github.io/` for a user site, or `https://YOUR_USERNAME.github.io/REPOSITORY/` for a project site. Relative asset and page links support both without edits. No custom domain is configured.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Landing page |
| `products.html` | Filterable product catalog |
| `products/` | Six individual product pages |
| `platform.html` | Platform details and expandable FAQs |
| `company.html` | Company and team content |
| `contact.html` | Email inquiry preparation |
| `styles.css` | Base responsive styles |
| `editorial.css` | Anduril-inspired editorial layout and responsive overrides |
| `app.js` | Mobile navigation, filters, inquiry preparation |
| `assets/rack-concept.webp` | Optimized hardware concept image |
| `assets/compute-detail.webp` | AI-generated hardware detail concept |
| `assets/favicon.svg` | Original shield logo as the site icon |
| `assets/devraq-logo.jpg` | Original DevRaQ shield and wordmark artwork |
| `.nojekyll` | Serves the site as plain static files |
| `tools/build.py` | Optional Python generator for shared HTML and copy |

## Editing

Edit the HTML, CSS, and JavaScript directly, then commit the changes. GitHub Pages republishes from your selected branch.

Alternatively, edit the content and shared templates in `tools/build.py`, then run `python3 tools/build.py` from the repository root. This regenerates the HTML pages and preserves the portable relative URLs. It **overwrites manual edits to generated HTML**. CSS, JavaScript, and the WebP image remain independently editable.

Optional local preview: run `python3 -m http.server 8000` from the repository root, then open `http://localhost:8000/`.

## Contact behavior

The form prepares an email draft addressed to `devraq@thinkcloud.in`. Visitors review it, then open their email app or copy the message. It does not submit to a backend or store inquiries. To change the recipient or phone number, update the HTML/shared templates and `app.js`.

## Content and imagery

Content is based on https://devraq.ai/. The industrial visual direction was inspired by Anduril; no Anduril brand assets are included. The server image is an AI-generated concept, labeled as such on the site, and is not a verified product photograph. Confirm product specifications and business contact details before using the site commercially.

This export is standalone and does not require ChatGPT sign-in. It contains no hosting credentials or private Site configuration.

## DevRaQ brand update

The header and footer use the original logo from https://devraq.ai/images/0/22279567/DevRaQ-logo--ZegeQb4OgXfsA6vBnDO3w.jpg . The full original artwork is included unchanged; CSS frames its shield and wordmark for compact navigation. The favicon embeds the shield from the same artwork. The original artwork displays a CC BY-SA mark; see the source site for its licensing terms.

The visual theme uses navy (`#101e33` / `#183353`), cyan (`#21c5d8`), and cool white (`#edf5f9`). Buttons, links, forms, diagrams, catalog rows, navigation, and mobile menus share this palette. The AI-generated server concept remains unchanged.

## Editorial design update

The landing page now features an oversized cinematic headline, three large product panels, a compact dark navigation bar, and an editorial platform section. Product detail pages lead with large titles and full-width hardware imagery. Build, Validate, and Operate navigation links preselect the catalog filter. Motion respects reduced-motion preferences. All original DevRaQ content, logo assets, and GitHub Pages portability remain included.
