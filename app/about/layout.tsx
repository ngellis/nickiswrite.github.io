import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Nick Ellis',
  description:
    'Nick Ellis (Nicholas Ellis) is a Princeton University-educated, Texas-raised screenwriter based in LA with projects at Netflix, Vertigo Entertainment, Fortitude, Entertainment 360, A+E Studios, and more.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Nick Ellis | Screenwriter',
    description:
      'Nick Ellis (Nicholas Ellis) is a Princeton University-educated, Texas-raised screenwriter based in LA with projects at Netflix, Vertigo Entertainment, Fortitude, Entertainment 360, A+E Studios, and more.',
    url: 'https://nickiswrite.com/about',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
