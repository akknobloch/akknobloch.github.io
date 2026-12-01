import Navigation from './Navigation'
import WorkProject from './WorkProject'
import { projects } from '../data/projects'

export default function WorkPage() {
  return (
    <>
      <Navigation activeTab="work" />
      <main className="mx-auto max-w-6xl px-5 pb-16 pt-32 text-custom-text sm:px-8 sm:pt-28">
        <h1 className="mb-8 text-4xl font-medium leading-tight tracking-tight sm:mb-12 sm:text-6xl">Product Design</h1>
        <div className="grid gap-6">
          {projects.map(project => <WorkProject key={project.id} project={project} />)}
        </div>
      </main>
    </>
  )
}
