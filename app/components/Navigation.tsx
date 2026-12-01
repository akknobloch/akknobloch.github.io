import Link from 'next/link'

export default function Navigation({ activeTab = 'about' }: { activeTab?: string }) {
  const tabStyle = (id: string) =>
    `relative flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm sm:text-base ${activeTab === id ? 'bg-custom-gray text-custom-text' : 'text-custom-text-muted hover:bg-gray-50'}`

  return (
    <header className="flex justify-center px-4 pb-6 pt-2 sm:pb-9 sm:pt-6">
      <nav aria-label="Main navigation" className="relative isolate grid grid-cols-2 gap-y-2 px-1 pb-1 before:absolute before:inset-x-0 before:bottom-0 before:-z-10 before:h-[52px] before:rounded-full before:border before:bg-white before:shadow-md sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-1 sm:p-1 sm:before:h-full">
        <Link href="/" aria-current={activeTab === 'about' ? 'page' : undefined} className={tabStyle('about')}>About</Link>
        <Link href="/" aria-label="Austin Knobloch home" className="col-span-2 row-start-1 mx-auto flex h-11 w-11 items-center justify-center rounded-full sm:col-span-1 sm:col-start-2">
          <img src="/assets/logo.svg" alt="" width="34" height="30" />
        </Link>
        <Link href="/web-design/" aria-current={activeTab === 'web-design' ? 'page' : undefined} className={tabStyle('web-design')}>Web Design</Link>
      </nav>
    </header>
  )
}
