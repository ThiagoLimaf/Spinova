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
  // O site executivo 2027 é uma página única em public/inicio.html.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/inicio.html" }],
    }
  },
  // Endereços antigos levam à seção certa da página única.
  async redirects() {
    return [
      { source: "/partners", destination: "/#rede", permanent: true },
      { source: "/rede", destination: "/#rede", permanent: false },
      { source: "/clientes", destination: "/#rede", permanent: true },
      { source: "/cases", destination: "/#rede", permanent: false },
      { source: "/metodo", destination: "/#metodo", permanent: false },
      { source: "/por-que-uma-ict", destination: "/#ict", permanent: false },
      { source: "/programas", destination: "/#frentes", permanent: false },
      { source: "/programas/:slug*", destination: "/#frentes", permanent: false },
      { source: "/software", destination: "/#frentes", permanent: true },
      { source: "/inovacao", destination: "/#frentes", permanent: true },
      { source: "/venture", destination: "/#frentes", permanent: true },
      { source: "/sobre", destination: "/", permanent: false },
      { source: "/monte-seu-programa", destination: "/#conversa", permanent: false },
      { source: "/diagnostico", destination: "/#conversa", permanent: false },
      { source: "/contato", destination: "/#conversa", permanent: true },
      { source: "/privacy-policy", destination: "/privacidade", permanent: true },
      { source: "/favicon-test", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
