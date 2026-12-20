/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/partners", destination: "/rede", permanent: true },
      { source: "/privacy-policy", destination: "/privacidade", permanent: true },
      { source: "/favicon-test", destination: "/", permanent: true },
      { source: "/software", destination: "/programas/software", permanent: true },
      { source: "/inovacao", destination: "/programas/inovacao-e-ia", permanent: true },
      { source: "/venture", destination: "/programas/investimento", permanent: true },
      { source: "/clientes", destination: "/cases", permanent: true },
      { source: "/contato", destination: "/diagnostico", permanent: true },
    ]
  },
}

export default nextConfig
