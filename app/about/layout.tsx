import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Nick Ellis',
  description:
    'Nick Ellis is a Texas-raised, LA-based screenwriter with Mark Wahlberg attached to Adidas vs. Puma. Projects with Fortitude, Netflix, Vertigo Entertainment, Entertainment 360, and more. Represented by Leverage Management.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Nick Ellis | Screenwriter',
    description:
      'Nick Ellis is a Texas-raised, LA-based screenwriter with Mark Wahlberg attached to Adidas vs. Puma. Projects with Fortitude, Netflix, Vertigo Entertainment, Entertainment 360, and more.',
    url: 'https://nickiswrite.com/about',
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
