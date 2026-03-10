import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 静的ファイルとして出力（S3デプロイ用）
  output: "export",
  // S3のURLルーティングに対応するためのスラッシュ付与
  trailingSlash: true,
  images: {
    // 静的エクスポート時は Next.js の画像最適化APIが使用不可のため無効化
    unoptimized: true,
  },
};

export default nextConfig;
