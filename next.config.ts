import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Solo en la imagen de Docker (ver Dockerfile). Nixpacks y `npm run start` siguen igual.
  ...(process.env.NEXT_STANDALONE === "1" ? { output: "standalone" as const } : {}),
}

export default nextConfig
