/**
 * Static Site Generation (SSG) config for GitHub Pages.
 *
 * - output: "export"  -> `next build` writes plain HTML/CSS/JS to /out (no Node server).
 * - basePath          -> GitHub Pages serves project sites at https://<user>.github.io/<repo>/,
 *                        so every link and asset must be prefixed with "/<repo>".
 *                        The GitHub Actions workflow sets NEXT_PUBLIC_BASE_PATH automatically;
 *                        locally it is empty so `npm run dev` still works at http://localhost:3000.
 * - trailingSlash     -> each page is exported as /about/index.html, which GitHub Pages
 *                        serves reliably at /about/.
 * - images.unoptimized -> the Next.js image optimizer needs a server, so images are
 *                        pre-optimized (WebP, resized) in /public/images instead.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
