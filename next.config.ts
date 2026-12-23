import type { NextConfig } from 'next';

// Plain HTML goes to out/. For a subfolder on the hosting: BASE_PATH=/test npm run build
const basePath = process.env.BASE_PATH || '';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // A random build number would change every page, and each deployment would upload the whole site
  generateBuildId: () => 'site',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  experimental: { globalNotFound: true },
  images: { unoptimized: true },
};
export default config;
