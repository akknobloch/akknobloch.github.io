import { shareMetadata } from './shareMetadata'
import PortfolioPage from './components/PortfolioPage'

export const metadata = shareMetadata(
  '/',
  'Austin Knobloch | Independent Web Designer in Peoria, IL',
  'Meet Austin Knobloch, a UX designer in the Peoria area who designs software for the trucking industry and builds websites for local businesses.',
  'about',
  'Austin Knobloch, independent web designer in Peoria, Illinois',
)

export default function Home() {
  return <PortfolioPage />
}



