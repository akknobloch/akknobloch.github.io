import Link from 'next/link'

export default function AboutSection() {
  return (
    <section aria-labelledby="about-austin" className="rounded-[32px] bg-custom-gray p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-4">
        <img src="/assets/austin-colorado.webp" alt="Austin on the summit of his first Colorado 14er" width="320" height="320" className="h-24 w-24 shrink-0 rounded-2xl sm:h-28 sm:w-28" />
        <h1 id="about-austin" className="min-w-[12rem] flex-1 text-3xl font-medium tracking-tight sm:text-4xl">Hi, I’m Austin Knobloch</h1>
      </div>
      <div className="mt-5 space-y-4 leading-relaxed text-custom-text-muted sm:text-lg">
        <p>I’m a UX designer in the Peoria area. In my day job, I design software that’s easier for people in trucking to use. I bring that same approach to the websites I build for local businesses, helping their customers find what they need and get in touch.</p>
        <p>Away from my desk, I like camping with my family and getting in a round of golf when I can. I’ll happily play or watch just about any sport.</p>
      </div>
      <Link href="/web-design/#contact" className="mt-6 inline-flex rounded-full bg-[#24372c] px-5 py-3 font-medium text-white hover:bg-black">Get in touch</Link>
    </section>
  )
}
