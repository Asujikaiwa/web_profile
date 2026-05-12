import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Phaiboon Pilachai — Full-Stack Engineer · AI/ML · IoT',
  description:
    'Portfolio of Phaiboon Pilachai — Full-Stack Engineer specializing in AI/ML, IoT Systems, and Web Development. KMUTT Computer Engineering.',
  keywords: ['Full-Stack Developer', 'AI Engineer', 'IoT', 'Next.js', 'NestJS', 'Bangkok', 'Thailand'],
  openGraph: {
    title: 'Phaiboon Pilachai — Full-Stack Engineer',
    description: 'Portfolio of Phaiboon Pilachai — AI/ML · IoT · Full-Stack',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
