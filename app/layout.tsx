import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Role Audit — Track Permission Creep & Role Sprawl',
  description: 'Scan Discord servers to identify unused roles, permission overlaps, and security risks from role accumulation. Built for community managers and server admins.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5bdf56aa-5707-43f0-a012-6aed323c3f58"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
