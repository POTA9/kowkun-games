/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/kowkun-games',
  assetPrefix: '/kowkun-games/',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig