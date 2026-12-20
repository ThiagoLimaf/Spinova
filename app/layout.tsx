import "./globals.css"
import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Exo_2 } from "next/font/google"
import Script from "next/script"
import SiteHeader from "@/components/site/header"
import SiteFooter from "@/components/site/footer"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })
const exo = Exo_2({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-exo", display: "swap" })

const DESC = "A Spinova desenha e conduz programas de inovação, do software ao investimento. Instituto de Ciência e Tecnologia em Recife."

export const metadata: Metadata = {
  title: { default: "Spinova | Da pesquisa ao resultado", template: "%s | Spinova" },
  description: DESC,
  metadataBase: new URL("https://spinova.solutions"),
  alternates: { canonical: "/" },
  applicationName: "Spinova",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Spinova | Da pesquisa ao resultado",
    description: DESC,
    url: "https://spinova.solutions",
    siteName: "Spinova",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0C0E",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`dark scroll-smooth ${geist.variable} ${geistMono.variable} ${exo.variable}`}>
      <body className="site-body bg-[#0B0C0E] text-white antialiased">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Spinova",
              url: "https://spinova.solutions",
              email: "contato@spinova.org.br",
              sameAs: ["https://www.linkedin.com/company/spinova-ict"],
              description: DESC,
            }),
          }}
        />
      </body>
    </html>
  )
}
