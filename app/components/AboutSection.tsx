import Link from 'next/link'

export default function AboutSection() {
  return (
    <section aria-labelledby="about-austin" className="self-start rounded-[32px] bg-custom-gray p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-4">
        <img src="/assets/austin-colorado.webp" alt="Austin on the summit of his first Colorado 14er" width="320" height="320" className="h-24 w-24 shrink-0 rounded-2xl sm:h-28 sm:w-28" />
        <h1 id="about-austin" className="min-w-[12rem] flex-1 text-3xl font-medium tracking-tight sm:text-4xl">Hi, I’m Austin Knobloch</h1>
      </div>
      <div className="mt-5 space-y-4 leading-relaxed text-custom-text-muted sm:text-lg">
        <p>I design and build websites for small businesses around Peoria, Illinois.</p>
        <p>One of the first things I like to ask is, “What do people call you about?” Those conversations tell me a lot about what belongs on your website. Sometimes the most helpful thing we can do is put an answer right where someone would look for it.</p>
        <p>Outside of work, I like camping with my family and getting in a round of golf when I can.</p>
      </div>
      <Link href="/web-design/#contact" className="mt-6 inline-flex rounded-full bg-[#24372c] px-5 py-3 font-medium text-white hover:bg-black">Tell me about your website</Link>
    </section>
  )
}
