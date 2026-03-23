import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // 静的書き出し設定（必要に応じて）
  images: {
    unoptimized: true, // テスト中は最適化をオフにするとエラーが出にくい
    // next.config.ts
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // ← これを追加！
      },
      {
        protocol: 'https',
        hostname: 'loremflickr.com', // ← 商品一覧で使うならこれも
      },
    ],
  },
  webpack: (config) => {
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 200,
      ignored: ['**/node_modules/**', '**/.next/**', '**/public/**'],
    };
    return config;
  },
};

export default nextConfig;