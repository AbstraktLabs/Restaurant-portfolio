import type { NextConfig } from "next";

// Static site: `npm run build` writes plain HTML/CSS/JS to `out/`.
// Set NEXT_PUBLIC_BASE_PATH (e.g. "/Restaurant-portfolio") when hosting under a
// sub-path such as GitHub Pages; leave it empty for Vercel, Netlify or a domain root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  images: {
    // The default image optimizer needs a server; a static export serves files as-is.
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents and partialPrefetching are not supported with `output: "export"`.
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
