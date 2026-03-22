import { ClerkProvider } from '@clerk/nextjs'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Pathwise — Career Connections',
  description: 'Connecting ambitious students with forward-thinking employers.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>
          <Header />
          <main style={{ minHeight: '100vh' }}>
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  )
}