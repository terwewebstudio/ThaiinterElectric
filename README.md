# Thai-Inter Electric Industries — Next.js migration

Redesigned multi-page Next.js App Router site based on the public Thai-Inter Electric Industries website, with an editorial layout inspired by Phenomenon Studio.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Pages

- `/` — redesigned home page, services, featured brands, customer reviews and featured articles
- `/about` — company background, branches, company record and distribution brands
- `/products` — product categories and brand information
- `/articles` — all 20 posts returned by the WordPress REST API
- `/articles/[slug]` — complete sanitized article content, statically generated
- `/contact` — branch contact details and request form
- `/en`, `/en/about`, `/en/contact` — existing English WordPress content
- `/privacy-policy` — retained public legacy page; old WordPress utility and article URLs forward to their current destinations

`data/wordpress-export.json` is the source snapshot fetched from the public WordPress REST API: 16 published pages and 20 published posts. The redesigned pages reorganize that content; legacy commerce pages route to the existing online shop.

The original Thai-Inter wordmark, favicon and Apple touch icon are saved in `public/` and used by the site header, footer and Next.js metadata. Main colors follow the original red, white and navy identity.

Product purchases remain on the existing online shop at `https://shop.thai-interelectric.co.th/`. The quote form opens a pre-addressed email draft; connect it to a server-side form delivery service before using it as an unattended production form. Selected attachments must be added manually to the email draft because `mailto:` does not transfer files.

## GitHub Pages

Pushes to `main` build and deploy a static export through GitHub Actions at `https://terwewebstudio.github.io/ThaiinterElectric/`. The workflow sets the project base path, keeps public assets and internal links under that path, and creates static forwarding pages for legacy WordPress URLs.
