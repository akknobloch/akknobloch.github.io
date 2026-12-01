import Link from 'next/link'

const tabs = [
  { id: 'about', label: 'About', href: '/' },
  { id: 'work', label: 'Product Design', href: '/work/' },
  { id: 'web-design', label: 'Web Design', href: '/web-design/' },
]

export default function Navigation({ activeTab = 'about' }: { activeTab?: string }) {
  return (
    <nav aria-label="Main navigation" className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center rounded-full border border-[#ededed] bg-white p-1 shadow-lg">
      <Link href="/" aria-label="Austin Knobloch home" className="hidden h-11 w-11 shrink-0 items-center justify-center min-[360px]:flex">
        <img src="/assets/logo.svg" alt="" width="34" height="30" />
      </Link>
      {tabs.map(({ id, label, href }) => (
        <Link key={id} href={href} aria-current={activeTab === id ? 'page' : undefined}
          className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2.5 py-2 text-sm sm:px-6 sm:text-base ${activeTab === id ? 'bg-custom-gray text-custom-text' : 'text-custom-text-muted hover:bg-gray-50'}`}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
