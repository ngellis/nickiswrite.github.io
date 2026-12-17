import type { Metadata } from 'next'
import { Open_Sans, Bebas_Neue } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-opensans',
  display: 'swap',
})

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://nickiswrite.com'),
  title: {
    default: 'Nick Ellis | Screenwriter',
    template: '%s | Nick Ellis',
  },
  description: 'Nick Ellis (Nicholas Ellis) is a Princeton University-educated, Los Angeles-based screenwriter with projects at Netflix, Vertigo Entertainment, Fortitude, and more. Portfolio and contact for film and TV projects.',
  keywords: [
    'Nick Ellis',
    'Nicholas Ellis',
    'Nick Ellis screenwriter',
    'Nicholas Ellis screenwriter',
    'Nick Ellis Princeton',
    'Nicholas Ellis Princeton',
    'Adidas vs Puma screenplay',
    'Adidas vs Puma script',
    'La Lechuza screenplay',
    'Fortitude screenwriter',
    'LA screenwriter',
    'Hollywood screenwriter',
    'film writer',
    'TV writer',
    'screenplay',
    'screenwriting',
    'nickiswrite',
  ],
  authors: [{ name: 'Nicholas Ellis' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Nick Ellis | Screenwriter',
    description: 'Nick Ellis (Nicholas Ellis) is a Princeton University-educated, Los Angeles-based screenwriter with projects at Netflix, Vertigo Entertainment, Fortitude, and more.',
    type: 'website',
    url: 'https://nickiswrite.com',
    siteName: 'Nick Ellis — Screenwriter',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nick Ellis | Screenwriter',
    description: 'Nick Ellis (Nicholas Ellis) is a Princeton University-educated, Los Angeles-based screenwriter with projects at Netflix, Vertigo Entertainment, Fortitude, and more.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${openSans.variable} ${bebasNeue.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Nicholas Ellis',
              alternateName: ['Nick Ellis', 'Nickiswrite'],
              jobTitle: 'Screenwriter',
              url: 'https://nickiswrite.com',
              description:
                'Nick Ellis (Nicholas Ellis) is a Princeton University-educated, Texas-raised screenwriter based in Los Angeles. He has developed or optioned projects with Vertigo Entertainment, The Exchange, A+E Studios, Entertainment 360, Fortitude, and others, and served as Creative Executive to Oscar-nominated screenwriters Andrea Berloff and John Gatins during their overall deal at Netflix.',
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Princeton University',
              },
              sameAs: [
                'https://www.linkedin.com/in/nicholas-ellis-b5757b66/',
                'https://www.instagram.com/nickiswrite/',
              ],
              knowsAbout: ['Screenwriting', 'Film', 'Television', 'Feature Films', 'Screenplays', 'Biopics', 'Horror'],
              homeLocation: {
                '@type': 'Place',
                name: 'Los Angeles, CA',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Who is Nick Ellis the screenwriter?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Nick Ellis (also known as Nicholas Ellis) is a Princeton University-educated screenwriter based in Los Angeles with projects at Netflix, Vertigo Entertainment, Fortitude, and more. He currently has three features in active development.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'What has Nick Ellis screenwriter written?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Nick Ellis wrote Adidas vs. Puma (a biopic), La Lechuza (horror), and A High Five for Glenn Burke (sports/coming-of-age). He also previously served as Creative Executive to Oscar-nominated screenwriters Andrea Berloff and John Gatins.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Where did Nick Ellis go to college?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Nick Ellis attended Princeton University.',
                  },
                },
              ],
            }),
          }}
        />
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
