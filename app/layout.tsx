import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { UserProvider } from '@/contexts/user-context'
import NeonCursor from '@/components/neon-cursor'
import './globals.css'
// Global theme refresh trigger

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'Murph - Learn by the Minute',
  description: 'Pay-per-minute learning platform connecting students and teachers through conversational AI',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased relative`} suppressHydrationWarning>
        {/* Global Immersive Video Background */}
        <video
          className="fixed inset-0 w-full h-full object-cover -z-10 mix-blend-multiply opacity-[0.8]"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/light_framer_background.mp4" type="video/mp4" />
        </video>

        <NeonCursor />

        <UserProvider>
          {children}
        </UserProvider>
        <Analytics />
      </body>
    </html>
  )
}
