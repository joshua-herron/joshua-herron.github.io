# Joshua Herron · portfolio site

Source for my portfolio: four case studies, experience and three runnable code samples. It's a static Astro site deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

## Run locally

Requires Node.js 22.23 or later (the workflow uses Node 24).

```sh
npm ci
npm run check
npm run build
npm run preview
```

A build without `SITE_URL` is a local review build: pages are marked `noindex`, and there are no canonical URLs or sitemap entries. The deployment workflow sets `SITE_URL` and `BASE_PATH` from the GitHub Pages configuration, which turns on indexing, canonical links, social cards and the sitemap.

## How content is controlled

- `src/data/approvals.json` lists historical material that appears only after I've approved it for publication. Its media files live in `public/media/`. The build fails if an approved item's files are missing, or if files for an unapproved item are present.
- Setting `github.user` in the same file adds the GitHub link to the navigation and links each code sample to its repository.
- The code-sample downloads in `public/downloads/` are built from the sample repositories.

## Licenses

The site's text, images and case material are © 2026 Joshua Herron, all rights reserved, and are not covered by an open license. The code-sample downloads in `public/downloads/` and the browser copy of one sample in `public/samples/` come from separate repositories released under the MIT License. EB Garamond and Source Sans 3 are included under the SIL Open Font License; the license texts are in `public/fonts/`.
