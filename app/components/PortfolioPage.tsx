import Navigation from './Navigation'
import AboutSection from './AboutSection'

export default function PortfolioPage() {
  return (
    <>
      <Navigation activeTab="about" />
      <main className="mx-auto max-w-2xl px-5 pb-12 sm:px-8">
        <AboutSection />
      </main>
    </>
  )
}
