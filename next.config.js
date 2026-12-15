/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // Workaround: the server-side SWC minifier miscompiles template literals in
  // @radix-ui/react-progress, producing invalid JS chunks during page data collection.
  experimental: {
    serverMinification: false,
  },
};

module.exports = nextConfig;
