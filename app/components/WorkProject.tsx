import Link from 'next/link'
import type { Project } from '../data/projects'

export default function WorkProject({ project }: { project: Project }) {
  return (
    <article className="relative grid gap-6 rounded-[32px] bg-custom-gray p-5 sm:p-8 md:grid-cols-2 md:items-center">
      <div className="min-w-0">
        {project.icon && <img src={project.icon} alt="" className="mb-4 h-8 w-8" />}
        <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
          <Link href={`/work/${project.id}/`} className="after:absolute after:inset-0 after:rounded-[32px] hover:underline focus-visible:after:outline">
            {project.title} <span aria-hidden="true" className="text-xl">↗</span>
          </Link>
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tags.map(tag => <li key={tag} className="rounded-full bg-white px-3 py-1 text-sm text-custom-text-muted">{tag}</li>)}
        </ul>
        <p className="mt-5 leading-relaxed text-custom-text-muted sm:text-lg">{project.description}</p>
        <p className="mt-5 border-l-2 border-[#7791d1] pl-4 leading-relaxed">{project.impact}</p>
      </div>
      {project.imageSrc && (
        <div className={`flex items-center justify-center rounded-2xl bg-white p-5 sm:p-8 ${project.imagePosition === 'left' ? 'md:order-first' : ''}`}>
          <img src={project.imageSrc} alt={`${project.title} interface`} className="max-h-80 w-full object-contain" />
        </div>
      )}
    </article>
  )
}
