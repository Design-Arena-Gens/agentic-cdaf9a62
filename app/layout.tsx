import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Monkey and Lion Tale',
  description: 'An animated story of a monkey playing with a lion\'s tail',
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
