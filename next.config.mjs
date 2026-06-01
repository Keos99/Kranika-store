/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Изображения товаров формируются как inline-SVG, внешние домены не требуются.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
