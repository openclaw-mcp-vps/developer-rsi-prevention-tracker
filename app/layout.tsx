import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RSI Prevention Tracker — Coding Break Reminders for Developers',
  description: 'Prevent repetitive strain injuries with personalized break schedules. Tracks coding patterns and sends smart notifications to keep your hands healthy.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f0202131-665c-47c6-b56a-340a753b5f5b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
