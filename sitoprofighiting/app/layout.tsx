import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PRO Fighting Jesolo | Combat, fitness e benessere',
  description: 'Pugilato, kickboxing, allenamento funzionale e percorsi al femminile a Jesolo. Scopri i corsi e prenota una prova con Roberto e Silvia.',
}
export const viewport: Viewport = { themeColor: '#0b0b0d' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>
}
