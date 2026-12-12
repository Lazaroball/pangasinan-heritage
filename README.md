# Pangasinan Heritage Digital Showcase

**Student Name:** [Your Full Name]
**Selected Framework:** Next.js 14 (App Router) with Static Site Generation (SSG)

**Live Website:**
[https://lazaroball.github.io/pangasinan-heritage/](https://lazaroball.github.io/pangasinan-heritage/)

---

## About the Project

A mobile-first, accessible web showcase for the Pangasinan Provincial Tourism Office that promotes
the province's heritage sites:

- **Hundred Islands** – Alaminos City
- **Cape Bolinao Lighthouse** – Bolinao
- **Balungao Hot Spring** – Balungao

Pages: Home, Heritage Sites (search + category filter), one detail page per site, Destinations, About, and a custom 404 page.

## Architecture (Atomic Design)

```
components/
  atoms/       Button (+ ButtonLink), Icon, Image, Typography
  molecules/   Breadcrumb, CategoryFilter, FeatureCard, HeritageCard, NavigationItem, SearchForm
  organisms/   CtaSection, Footer, HeaderNavigation, HeritageGrid, HeritageSitesExplorer,
               Hero, HeroSlideshow, PageHero
app/           Pages (templates/pages) using the App Router
lib/           Content and helpers, kept separate from the UI
  heritage-sites-data.ts   all heritage site content (add a site here, a page is generated for it)
  design-tokens.ts         color tokens
  asset-path.ts            adds the GitHub Pages base path to image URLs
```

Content is decoupled from components: adding a new heritage site only requires a new entry in
`lib/heritage-sites-data.ts` and its images in `public/images/`. The detail page is generated
automatically through `generateStaticParams()`.

## Static Site Generation (Deliverable 2.1)

`next.config.mjs` uses `output: "export"`, so `npm run build` pre-renders every page to plain
HTML, CSS and JS in the `out/` folder. No server is needed, which makes it a JAMstack site that
GitHub Pages can host.

| Setting | Why |
| --- | --- |
| `output: "export"` | Generates static HTML for every route at build time |
| `generateStaticParams()` | Pre-renders one page per heritage site (`/heritage-sites/[slug]/`) |
| `basePath` from `NEXT_PUBLIC_BASE_PATH` | GitHub Pages serves the site at `/<repo-name>/`; links and assets get that prefix |
| `trailingSlash: true` | Exports `about/index.html` etc., which GitHub Pages serves cleanly at `/about/` |
| `images.unoptimized` + pre-optimized WebP | The Next.js image optimizer needs a server, so images are resized and converted ahead of time |
| `public/.nojekyll` | Stops GitHub Pages' Jekyll from hiding the `_next/` folder |

## Performance, Mobile-First and Accessibility

- **Fast on 3G/4G:** WebP images resized to their display size (cards use 640px thumbnails),
  self-hosted Inter font (no Google Fonts request), only the first hero photo loads with the
  page and the others load afterwards, fixed aspect ratios so nothing shifts while loading.
- **Mobile-first:** Tailwind CSS mobile-first breakpoints, a collapsible mobile menu, 44px touch targets.
- **WCAG 2.1 AA:** skip link, landmarks, logical heading order, visible focus rings, alt text,
  sufficient color contrast, `aria-current` on the active page, a live result count for search,
  a pause button for the hero slideshow (WCAG 2.2.2), and `prefers-reduced-motion` support.
- **SEO:** per-page titles and descriptions, Open Graph tags, `sitemap.xml` and `robots.txt`.

## Run Locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
```

## Deployment (Deliverable 2.2)

Deployment is automated with GitHub Actions (`.github/workflows/deploy.yml`):

1. Push to the `main` branch.
2. The workflow installs dependencies, runs `npm run build` with the correct base path, and
   uploads the `out/` folder.
3. GitHub Pages publishes it at `https://<username>.github.io/<repo-name>/`.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and
choose **GitHub Actions**.

## Lighthouse Results (Deliverable 2.3)

Audited on the live GitHub Pages URL in Chrome DevTools → Lighthouse (Mobile).

| Category | Target | Score |
| --- | --- | --- |
| Performance | ≥ 80 | _fill in_ |
| Accessibility | ≥ 85 | _fill in_ |
| Best Practices | ≥ 85 | _fill in_ |
| SEO | ≥ 90 | _fill in_ |

## Image Credits

Photos of Hundred Islands, Cape Bolinao Lighthouse and Balungao Hot Spring are used for
educational purposes. Inter typeface © The Inter Project Authors, SIL Open Font License 1.1.
