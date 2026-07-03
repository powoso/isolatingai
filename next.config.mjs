/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Every route prerenders, so emit a fully static site to out/ for
  // deployment on Cloudflare Workers static assets.
  output: "export",
  // Static export can't use the Next image optimizer (no server at runtime).
  images: { unoptimized: true },
};

export default nextConfig;
