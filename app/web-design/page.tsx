import type { Metadata } from 'next'
import Navigation from '../components/Navigation'

const title = 'Small Business Web Design in Peoria, IL | Austin Knobloch'
const description = 'Need a new website or a refresh? I design websites for Peoria-area small businesses and help with hosting and updates. See examples of my work.'
const url = 'https://aknobloch.com/web-design/'

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
}

const projects = [
  {
    name: 'Anchored Plumbing & Backflow', domain: 'anchoredpandb.com',
    image: 'anchoredpandb',
    description: 'Homeowners can check which plumbing services Clayton offers and call him directly from their phone.',
  },
  {
    name: 'Rock Solid Inspections', domain: 'rocksolidinspections.com',
    image: 'rocksolidinspections',
    description: 'Homebuyers can compare inspection services, see pricing, and learn when to add a radon test.',
  },
  {
    name: 'Garden of Grace Florals', domain: 'gardenofgraceflorals.com',
    image: 'gardenofgraceflorals',
    description: 'Couples can explore wedding bouquets, table flowers, and ceremony arrangements before asking about their date.',
  },
]

export default function WebDesignPage() {
  return (
    <>
      <Navigation activeTab="web-design" />
      <main className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:pt-28 text-custom-text sm:px-8">
        <header className="rounded-[32px] bg-[#edf2ec] px-6 py-12 sm:p-14">
          <p className="mb-5 text-sm font-medium">Austin Knobloch · Independent web designer</p>
          <h1 className="max-w-3xl text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            Web design for small businesses in Peoria, Illinois
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">
            Need a website for a new business? Have one that’s a little out of date? I can help with either. You’ll work directly with me from the first conversation through launch.
          </p>
          <a href="#contact" className="mt-7 inline-block rounded-full bg-[#24372c] px-6 py-3 font-medium text-white hover:bg-black">Tell me about your project</a>
        </header>
        <section aria-labelledby="services" className="py-10 sm:py-12">
          <h2 id="services" className="mb-5 text-3xl font-medium tracking-tight">How I can help</h2>
          <dl className="grid gap-5 md:grid-cols-3 md:gap-7">
            <div>
              <dt className="text-lg font-medium">New websites</dt>
              <dd className="mt-1 leading-relaxed text-custom-text-muted">We’ll work out which pages you need. I’ll design and build a site that’s easy to use on a phone.</dd>
            </div>
            <div>
              <dt className="text-lg font-medium">Website refreshes</dt>
              <dd className="mt-1 leading-relaxed text-custom-text-muted">If you already have a site, we can keep what works and update the parts that no longer fit your business.</dd>
            </div>
            <div>
              <dt className="text-lg font-medium">Hosting and updates</dt>
              <dd className="mt-1 leading-relaxed text-custom-text-muted">I can host your site and help after launch when you need to change a service, swap photos, or add a page.</dd>
            </div>
          </dl>
        </section>
        <section aria-labelledby="client-work" className="border-t border-gray-200 py-10 sm:py-12">
          <h2 id="client-work" className="scroll-mt-32 mb-6 text-3xl font-medium tracking-tight">Local businesses I’ve designed for</h2>
          <div className="grid gap-7 md:grid-cols-3">
            {projects.map(project => (
              <article key={project.domain}>
                <a href={`https://${project.domain}/`} className="group block">
                  <img src={`/assets/web-design/${project.image}.webp`} width="960" height="615" loading="lazy" alt="" className="w-full rounded-2xl border border-gray-200" />
                  <h3 className="mt-4 text-xl font-medium group-hover:underline">{project.name} <span aria-hidden="true">↗</span></h3>
                </a>
                <p className="mt-2 leading-relaxed text-custom-text-muted">{project.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="scroll-mt-32 rounded-[32px] bg-custom-gray p-7 sm:p-12">
          <h2 className="text-3xl font-medium tracking-tight">What do you have in mind?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">Tell me a little about your business and what you’d like help with. If you already have a website, send me the link so I can take a look.</p>
          <a href="mailto:akknobloch3@gmail.com?subject=Website%20project" className="mt-5 inline-block font-medium underline underline-offset-4">Email me about your website</a>
        </section>
      </main>
    </>
  )
}
