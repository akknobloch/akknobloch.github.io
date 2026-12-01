import type { Metadata } from 'next'
import PortfolioPage from './components/PortfolioPage'

export const metadata: Metadata = {
  title: 'Austin Knobloch | Independent Web Designer in Peoria, IL',
  alternates: { canonical: 'https://aknobloch.com/' },
  description: 'Meet Austin Knobloch, a Peoria-area web designer building websites for small businesses. Explore client work and get in touch about your website.',
}

export default function Home() {
  return <PortfolioPage />
}



