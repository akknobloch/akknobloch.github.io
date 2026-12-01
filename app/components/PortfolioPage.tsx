import Link from 'next/link'
import Navigation from './Navigation'
import AboutSection from './AboutSection'

export default function PortfolioPage() {
  return (
    <>
      <Navigation activeTab="about" />
      <main className="mx-auto grid max-w-6xl gap-6 px-5 pb-12 pt-32 sm:px-8 sm:pt-28 lg:grid-cols-2">
        <AboutSection />
        <section aria-labelledby="featured-client" className="self-start rounded-[32px] bg-[#edf2ec] p-6 sm:p-8">
          <p className="mb-3 text-sm font-medium">Featured client website</p>
          <h2 id="featured-client" className="mb-5 text-3xl font-medium tracking-tight">Anchored Plumbing &amp; Backflow</h2>
          <a href="https://anchoredpandb.com/">
            <img src="/assets/web-design/anchoredpandb.webp" alt="Visit the Anchored Plumbing & Backflow website" width="960" height="615" className="w-full rounded-2xl" />
          </a>
          <p className="mt-5 leading-relaxed">When someone needs a plumber, they usually have a specific job in mind. I made it easy to check what Clayton handles and call him right from the page.</p>
          <Link href="/web-design/#client-work" className="mt-5 inline-flex py-2 font-medium underline underline-offset-4">See more client websites</Link>
        </section>
      </main>
    </>
  )
}
