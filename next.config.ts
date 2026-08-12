import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Demo artwork is generated locally as SVG, so no remote patterns are required.
    // Add entries here when swapping in real photography from a remote host.
    remotePatterns: [],
  },
}

export default nextConfig
