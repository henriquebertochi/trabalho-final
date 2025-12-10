import './globals.css'
import Header from '@/components/Header'

export const metadata = {
  title: 'Matuê Programador - Full Stack do Trap',
  description: 'Faço o beat e o backend',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  )
}