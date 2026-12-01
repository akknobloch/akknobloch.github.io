import { shareMetadata } from './shareMetadata'
import PortfolioPage from './components/PortfolioPage'

export const metadata = shareMetadata(
  '/',
  'Austin Knobloch | Independent Web Designer in Peoria, IL',
  'I design websites for small businesses around Peoria. Get to know me and see the site I built for Anchored Plumbing & Backflow.',
  'about',
  'Austin Knobloch, independent web designer in Peoria, Illinois',
)

export default function Home() {
  return <PortfolioPage />
}



