import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata = {
  title: {
    template: '%s - Rejovot',
    default:
      'Bienvenidos',
  },
  description:
    'Rejovot es una metáfora del trabajo interior: cavar para remover las malas midot (cualidades negativas), construir con las buenas, y crear un recipiente profundo y firme que permita recibir la luz, la sabiduría y el propósito del alma, en armonía con el ciclo del calendario hebreo.',
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
