/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable source maps in production for security
  productionBrowserSourceMaps: false,

  // Image optimization
  images: {
    formats: ["image/webp"],
  },
}

module.exports = nextConfig
