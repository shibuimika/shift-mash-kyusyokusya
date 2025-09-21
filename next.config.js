/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Netlify対応: 静的エクスポート設定
  distDir: 'out',
}

module.exports = nextConfig

