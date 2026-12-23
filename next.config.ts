import type { NextConfig } from 'next';

// Готовые HTML-файлы попадают в папку out/. Для подпапки на хостинге: BASE_PATH=/test npm run build
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.BASE_PATH || '',
  images: { unoptimized: true },
};
export default config;
