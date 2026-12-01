import Link from 'next/link'

const tabs = [
  { id: 'about', label: 'About', href: '/' },
  { id: 'work', label: 'Work', href: '/work/' },
  { id: 'web-design', label: 'Web Design', href: '/web-design/' },
]

export default function Navigation({ activeTab = 'about' }: { activeTab?: string }) {
  return (
    <nav aria-label="Main navigation" className="fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center rounded-full border border-[#ededed] bg-white p-1 shadow-lg">
      <Link href="/" aria-label="Austin Knobloch home" className="mx-2 shrink-0">
        <img src="/assets/logo.svg" alt="" width="34" height="30" />
      </Link>
      {tabs.map(({ id, label, href }) => (
        <Link key={id} href={href} aria-current={activeTab === id ? 'page' : undefined}
          className={`whitespace-nowrap rounded-full px-3 py-3 text-sm sm:px-6 sm:text-base ${activeTab === id ? 'bg-custom-gray text-custom-text' : 'text-custom-text-muted hover:bg-gray-50'}`}>
          {label}
        </Link>
      ))}
    </nav>
  )
}
