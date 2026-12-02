import Link from 'next/link'

export default function AboutSection() {
  return (
    <section aria-labelledby="about-austin" className="rounded-[32px] bg-custom-gray p-6 sm:p-8">
      <h1 id="about-austin" className="text-3xl font-medium tracking-tight sm:text-4xl">Hi, I’m Austin Knobloch</h1>
      <div className="mt-5 space-y-4 leading-relaxed text-custom-text-muted sm:text-lg">
        <p>I’m a UX designer in the Peoria area. During the day I design software for the trucking industry. I also build websites for local businesses.</p>
        <p>Outside of work, I like camping with my family and getting in a round of golf when I can.</p>
      </div>
      <Link href="/web-design/#contact" className="mt-6 inline-flex rounded-full bg-[#24372c] px-5 py-3 font-medium text-white hover:bg-black">Get in touch</Link>
    </section>
  )
}
