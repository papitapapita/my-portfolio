import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Generates plain HTML/CSS/JS files in /out so any static host can serve them
  output: "export",
  // Each page is exported as /route/index.html
  trailingSlash: true,
  // The Image Optimization API needs a server; static hosting serves files as-is
  images: { unoptimized: true },
};

export default nextConfig;
