/** @type {import('next').NextConfig} */
// Static export for GitHub Pages, served from the domain ROOT — either a user
// page (https://<user>.github.io/) or a custom domain. Because the site is at
// the root, no basePath/assetPrefix is needed and the app's root-absolute asset
// paths (e.g. "/logo.svg", "/fonts/…") resolve correctly as-is.
//
// NOTE: this will NOT work as a project page (…github.io/portfolio/). Serving
// under a subpath would require a basePath plus prefixing every hardcoded asset
// reference in constants.ts, the components, and globals.scss.
//
// Build with `npm run build` (runs `next build && next export`) → outputs to `out/`.
module.exports = {
  images: {
    unoptimized: true,
  },
};
