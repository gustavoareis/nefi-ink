import type { Metadata } from 'next'
import { Cinzel_Decorative, Cormorant_Garamond } from 'next/font/google'
import MotionProvider from '@/components/MotionProvider'
import './globals.css'

const cinzel = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-cinzel',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gustavoareis.github.io'),
  title: 'nefi.ink | Ramon Néfi, tatuagem blackwork e sketch',
  description:
    'Portfólio de Ramon Néfi, tatuador especializado em blackwork e sketch. Veja os trabalhos e agende sua sessão pelo WhatsApp.',
  keywords: 'tatuagem, tatuador, blackwork, sketch, tattoo, nefi.ink, ramon nefi',
  openGraph: {
    title: 'nefi.ink | Ramon Néfi',
    description: 'Tatuagens blackwork e sketch por Ramon Néfi.',
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/nefi-ink/images/profile/image1.jpg' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cinzel.variable} ${cormorant.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
