import { shelfBooks } from '@/data/shelf-books'

const readingBooks = shelfBooks.filter((book) => book.status === 'reading')
const categories = [...new Set(readingBooks.map((book) => book.category))]

export default function BooksTab() {
  return (
    <section className="mb-12">
      <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-6">
        Currently reading on{' '}
        <a
          href="https://oakshelf.parasparkash.workers.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-900 dark:text-zinc-100 hover:underline"
        >
          Oak Shelf
        </a>
        .
      </p>
      <div className="space-y-8">
        {categories.map((category) => {
          const books = readingBooks.filter((book) => book.category === category)
          return (
            <div key={category}>
              <h3 className="text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-3">{category}</h3>
              <ul className="grid grid-cols-3 sm:grid-cols-4 gap-x-3 gap-y-5">
                {books.map((book) => (
                  <li key={book.id}>
                    <a
                      href={`https://oakshelf.parasparkash.workers.dev/#/book/${book.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group"
                      title={book.title}
                    >
                      <div className="aspect-[2/3] overflow-hidden rounded border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
                        {book.cover ? (
                          // Covers are served by Open Library, outside this site's image optimizer.
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={book.cover}
                            alt=""
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <span className="flex h-full items-center px-2 text-center text-[10px] text-zinc-500 dark:text-zinc-400">
                            {book.title}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[10px] leading-snug text-zinc-700 dark:text-zinc-300 line-clamp-2 group-hover:text-zinc-900 dark:group-hover:text-zinc-100">
                        {book.title}
                      </p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400 line-clamp-1">{book.authors}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
