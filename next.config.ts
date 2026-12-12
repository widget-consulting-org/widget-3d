import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // three ships modern ESM; transpiling keeps older Safari happy.
  transpilePackages: ['three'],
};

export default nextConfig;
