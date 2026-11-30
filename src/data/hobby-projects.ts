export interface HobbyProject {
  name: string
  description: string
  tags: string[]
  href: string
  image: string
  year?: string
}

export const hobbyProjects: HobbyProject[] = [
  {
    name: 'Oak Shelf',
    year: '2026',
    description:
      'A book companion for keeping a personal library, tracking reading progress, and collecting quotes. Built as a small shelf for books I am reading and want to remember.',
    tags: ['Books', 'Reading', 'Flutter'],
    href: 'https://oakshelf.parasparkash.workers.dev/',
    image: '/assets/hobby/oakshelf.png',
  },
  {
    name: 'Eigenotes',
    description:
      'A static site for mathematical notes. Markdown becomes a searchable journal with KaTeX, wiki-style links, and a folder tree for jumping between topics.',
    tags: ['Maths', 'Notes', 'KaTeX'],
    href: 'https://eigenotes.vercel.app',
    image: '/assets/hobby/eigenotes.png',
  },
  {
    name: 'StoicJournal',
    description:
      'A personal journal for self-quantization: daily notes and habits kept in one place so a long stretch of ordinary days stays readable.',
    tags: ['Journal', 'Habits', 'Self Quantization'],
    href: 'https://stoicjournals.netlify.app/u/parasparkash',
    image: '/assets/hobby/stoicjournal.png',
  },
  {
    name: 'CS / Architecture Notes',
    description:
      'Working notes on computer science and system architecture, kept as a public notebook rather than a finished course.',
    tags: ['CS', 'Architecture', 'Notes'],
    href: 'https://parasparkash.notion.site',
    image: '/assets/hobby/notes.png',
  },
]
