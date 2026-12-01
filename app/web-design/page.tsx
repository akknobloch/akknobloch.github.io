import type { Metadata } from 'next'
import Navigation from '../components/Navigation'

const title = 'Small Business Web Design in Peoria, IL | Austin Knobloch'
const description = 'I design, build, and maintain websites for small businesses in the Peoria area. Explore local client websites and get in touch about your project.'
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
            I build websites for business owners around Peoria. Whether you’re opening your doors or updating a site you’ve had for years, I’ll help customers see what you do, where you work, and how to reach you.
          </p>
          <a href="#contact" className="mt-7 inline-block rounded-full bg-[#24372c] px-6 py-3 font-medium text-white hover:bg-black">Tell me about your project</a>
        </header>
        <section aria-labelledby="client-work" className="py-12 sm:py-16">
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
          <h2 className="text-3xl font-medium tracking-tight">What does your website need to do?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">I can help plan the pages, design and build the site, and handle hosting and updates after launch. Send me your current website if you have one, and tell me what you’d like customers to find or do more easily.</p>
          <a href="mailto:akknobloch3@gmail.com?subject=Website%20project" className="mt-5 inline-block font-medium underline underline-offset-4">Email Austin about a website</a>
        </section>
      </main>
    </>
  )
}
