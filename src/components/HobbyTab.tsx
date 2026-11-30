import Image from 'next/image'
import { hobbyProjects } from '@/data/hobby-projects'

export default function HobbyTab() {
  return (
    <section className="mb-12">
      <ul className="space-y-8">
        {hobbyProjects.map((project, index) => (
          <li
            key={project.name}
            className="animate-slide-left"
            style={{ animationDelay: `${Math.min(index, 10) * 40}ms` }}
          >
            <div className="group hover:translate-x-1 transition-transform duration-150 ease-out">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block mb-2 max-w-xl"
                title={`Visit ${project.name}`}
              >
                <Image
                  src={project.image}
                  alt={`${project.name} homepage`}
                  width={1280}
                  height={800}
                  className="w-full h-auto rounded-md border border-zinc-200 dark:border-zinc-700"
                />
              </a>
              <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                <h3 className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {project.name}
                  {project.year ? ` (${project.year})` : ''}
                </h3>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors flex items-center"
                  title={`Visit ${project.name}`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-2 text-justify">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-1.5 py-0.5 text-[10px] rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
