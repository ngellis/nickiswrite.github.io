import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Nick Ellis',
  description:
    'Get in touch with Nick Ellis (Nicholas Ellis), Los Angeles-based screenwriter. Inquiries for film and TV projects welcome.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Nick Ellis | Screenwriter',
    description:
      'Get in touch with Nick Ellis (Nicholas Ellis), Los Angeles-based screenwriter. Inquiries for film and TV projects welcome.',
    url: 'https://nickiswrite.com/contact',
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
