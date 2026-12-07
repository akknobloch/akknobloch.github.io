import { ArrowUpRight, PanelsTopLeft, RefreshCw, Server } from 'lucide-react'
import { shareMetadata } from '../shareMetadata'
import Navigation from '../components/Navigation'
import styles from './web-design.module.css'

export const metadata = shareMetadata(
  '/web-design/',
  'Small Business Web Design in Peoria, IL | Austin Knobloch',
  'Need a new website or a refresh? See local websites I’ve built and how I can help with design, hosting, and updates.',
  'web-design',
  'Web design for small businesses in Peoria, Illinois, with a preview of the Anchored Plumbing website',
)

const projects = [
  {
    name: 'Anchored Plumbing & Backflow', domain: 'anchoredpandb.com',
    image: 'anchoredpandb',
    description: 'Homeowners can look through photos of Clayton’s plumbing work and tap to call him about their own project.',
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

const services = [
  {
    title: 'New websites',
    icon: PanelsTopLeft,
    description: 'We’ll work out which pages you need. I’ll design and build a site that’s easy to use on a phone.',
  },
  {
    title: 'Website refreshes',
    icon: RefreshCw,
    description: 'If you already have a site, we can keep what works and update the parts that no longer fit your business.',
  },
  {
    title: 'Hosting and updates',
    icon: Server,
    description: 'I can host your site and handle updates after launch. If you’d like to make changes yourself, I can set up a simple editor for updating services, photos, and text.',
  },
]

export default function WebDesignPage() {
  return (
    <>
      <Navigation activeTab="web-design" />
      <main className="mx-auto max-w-6xl px-5 pb-16 text-custom-text sm:px-8">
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
            {services.map(({ title, icon: Icon, description }) => (
              <div key={title}>
                <dt className="flex items-center gap-3 text-lg font-medium">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf2ec] text-[#24372c]" aria-hidden="true">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  {title}
                </dt>
                <dd className="mt-2 leading-relaxed text-custom-text-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="client-work" className="border-t border-gray-200 py-10 sm:py-12">
          <h2 id="client-work" className="scroll-mt-6 mb-6 text-3xl font-medium tracking-tight">Local businesses I’ve designed for</h2>
          <div className="grid gap-7 md:grid-cols-3">
            {projects.map(project => (
              <article key={project.domain}>
                <a href={`https://${project.domain}/`} className={`${styles.projectLink} group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24372c]`}>
                  <div className={`${styles.preview} overflow-hidden rounded-2xl border border-gray-200`}>
                    <img src={`/assets/web-design/${project.image}.webp`} width="960" height="615" loading="lazy" alt="" className={`${styles.previewImage} w-full`} />
                  </div>
                  <h3 className="mt-4 text-xl font-medium group-hover:underline group-focus-visible:underline">
                    {project.name}{' '}
                    <ArrowUpRight aria-hidden="true" className={`${styles.projectArrow} inline-block h-4 w-4 align-[-0.075em] text-[#24372c]`} />
                  </h3>
                </a>
                <p className="mt-2 leading-relaxed text-custom-text-muted">{project.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="scroll-mt-6 rounded-[32px] bg-custom-gray p-7 sm:p-12">
          <h2 className="text-3xl font-medium tracking-tight">What do you have in mind?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">Tell me what you need and share your current site if you have one. I’ll put together a quote that breaks out the design cost and ongoing hosting so you know what to budget.</p>
          <a href="mailto:akknobloch3@gmail.com?subject=Website%20project" className="mt-5 inline-block font-medium underline underline-offset-4">Email me about your website</a>
        </section>
      </main>
    </>
  )
}
