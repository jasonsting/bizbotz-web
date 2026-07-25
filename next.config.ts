import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: deploys to Azure Static Web Apps free tier as pure static
  // assets; the RAG demo API lives in Azure Functions, not in Next.js routes.
  output: "export",
};

export default nextConfig;
