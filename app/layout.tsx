import type { Metadata, Viewport } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-newsreader' })

export const metadata: Metadata = {
  title: 'TraduBot — Fale o mundo com confiança',
  description: 'Treinamento de idiomas com conversação, tradução contextual e insights personalizados por IA.',
}
export const viewport: Viewport = { themeColor: '#08785d', width: 'device-width', initialScale: 1, userScalable: true }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className="bg-background"><body className={`${inter.variable} ${newsreader.variable} font-sans antialiased`}>{children}</body></html>
}
