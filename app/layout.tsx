import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Madrid Cafe - Vadodara',
  description: 'QR-based ordering system for Madrid Cafe',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
