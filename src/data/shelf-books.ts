export interface ShelfBook {
  id: number
  title: string
  authors: string
  cover: string
  category: string
  status: 'want' | 'reading' | 'read'
}

export const shelfBooks: ShelfBook[] = [
  {
    "id": 1,
    "title": "Options, Futures, and Other Derivatives",
    "authors": "John C. Hull",
    "cover": "https://covers.openlibrary.org/b/id/8702910-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 2,
    "title": "Advances in Financial Machine Learning",
    "authors": "Marcos López de Prado",
    "cover": "https://covers.openlibrary.org/b/id/9224592-M.jpg",
    "category": "Quantitative Finance",
    "status": "reading"
  },
  {
    "id": 3,
    "title": "Stochastic Calculus for Finance I: The Binomial Asset Pricing Model",
    "authors": "Steven E. Shreve",
    "cover": "https://covers.openlibrary.org/b/id/245022-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 4,
    "title": "Stochastic Calculus for Finance II: Continuous-Time Models",
    "authors": "Steven E. Shreve",
    "cover": "",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 5,
    "title": "Paul Wilmott on Quantitative Finance",
    "authors": "Paul Wilmott",
    "cover": "https://covers.openlibrary.org/b/id/299490-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 6,
    "title": "Quantitative Trading",
    "authors": "Ernest P. Chan",
    "cover": "https://covers.openlibrary.org/b/id/6739594-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 7,
    "title": "Algorithmic Trading: Winning Strategies and Their Rationale",
    "authors": "Ernest P. Chan",
    "cover": "",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 8,
    "title": "Dynamic Hedging: Managing Vanilla and Exotic Options",
    "authors": "Nassim Nicholas Taleb",
    "cover": "https://covers.openlibrary.org/b/id/301286-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 9,
    "title": "The Concepts and Practice of Mathematical Finance",
    "authors": "Mark S. Joshi",
    "cover": "https://covers.openlibrary.org/b/id/357680-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 10,
    "title": "Active Portfolio Management",
    "authors": "Richard C. Grinold, Ronald N. Kahn",
    "cover": "https://covers.openlibrary.org/b/id/54093-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 11,
    "title": "Quantitative Equity Portfolio Management",
    "authors": "Ludwig B. Chincarini, Daehwan Kim",
    "cover": "https://covers.openlibrary.org/b/id/1080280-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 12,
    "title": "Arbitrage Theory in Continuous Time",
    "authors": "Tomas Björk",
    "cover": "https://covers.openlibrary.org/b/id/7565194-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 13,
    "title": "Financial Calculus: An Introduction to Derivative Pricing",
    "authors": "Martin Baxter, Andrew Rennie",
    "cover": "",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 14,
    "title": "Algorithmic and High-Frequency Trading",
    "authors": "Álvaro Cartea, Sebastian Jaimungal, José Penalva",
    "cover": "",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 15,
    "title": "Market Microstructure Theory",
    "authors": "Maureen O'Hara",
    "cover": "",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 16,
    "title": "Trading and Exchanges: Market Microstructure for Practitioners",
    "authors": "Larry Harris",
    "cover": "https://covers.openlibrary.org/b/id/125428-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 17,
    "title": "The Econometrics of Financial Markets",
    "authors": "John Y. Campbell, Andrew W. Lo, A. Craig MacKinlay",
    "cover": "https://covers.openlibrary.org/b/id/441244-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 18,
    "title": "Analysis of Financial Time Series",
    "authors": "Ruey S. Tsay",
    "cover": "https://covers.openlibrary.org/b/id/304546-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 19,
    "title": "Machine Learning for Asset Managers",
    "authors": "Marcos López de Prado",
    "cover": "",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 20,
    "title": "My Life as a Quant: Reflections on Physics and Finance",
    "authors": "Emanuel Derman",
    "cover": "https://covers.openlibrary.org/b/id/1240123-M.jpg",
    "category": "Quantitative Finance",
    "status": "want"
  },
  {
    "id": 21,
    "title": "The Republic",
    "authors": "Plato",
    "cover": "https://covers.openlibrary.org/b/id/12828820-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 22,
    "title": "Nicomachean Ethics",
    "authors": "Aristotle",
    "cover": "https://covers.openlibrary.org/b/id/12593945-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 23,
    "title": "Meditations",
    "authors": "Marcus Aurelius",
    "cover": "https://covers.openlibrary.org/b/id/13202688-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 24,
    "title": "Critique of Pure Reason",
    "authors": "Immanuel Kant",
    "cover": "https://covers.openlibrary.org/b/id/8462052-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 25,
    "title": "Meditations on First Philosophy",
    "authors": "René Descartes",
    "cover": "https://covers.openlibrary.org/b/id/12752049-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 26,
    "title": "Beyond Good and Evil",
    "authors": "Friedrich Nietzsche",
    "cover": "https://covers.openlibrary.org/b/id/14444933-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 27,
    "title": "The Problems of Philosophy",
    "authors": "Bertrand Russell",
    "cover": "https://covers.openlibrary.org/b/id/6947403-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 28,
    "title": "A Treatise of Human Nature",
    "authors": "David Hume",
    "cover": "https://covers.openlibrary.org/b/id/8242787-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 29,
    "title": "Tractatus Logico-Philosophicus",
    "authors": "Ludwig Wittgenstein",
    "cover": "https://covers.openlibrary.org/b/id/5415771-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 30,
    "title": "The Story of Philosophy",
    "authors": "Will Durant",
    "cover": "https://covers.openlibrary.org/b/id/405360-M.jpg",
    "category": "General Philosophy",
    "status": "want"
  },
  {
    "id": 31,
    "title": "The Yoga Sutras of Patanjali",
    "authors": "Patanjali",
    "cover": "https://covers.openlibrary.org/b/id/8866457-M.jpg",
    "category": "Yoga",
    "status": "want"
  },
  {
    "id": 32,
    "title": "Light on Yoga",
    "authors": "B.K.S. Iyengar",
    "cover": "",
    "category": "Yoga",
    "status": "want"
  },
  {
    "id": 33,
    "title": "Autobiography of a Yogi",
    "authors": "Paramahansa Yogananda",
    "cover": "https://covers.openlibrary.org/b/id/805448-M.jpg",
    "category": "Yoga",
    "status": "want"
  },
  {
    "id": 34,
    "title": "Asana Pranayama Mudra Bandha",
    "authors": "Swami Satyananda Saraswati",
    "cover": "https://covers.openlibrary.org/b/id/1046402-M.jpg",
    "category": "Yoga",
    "status": "want"
  },
  {
    "id": 35,
    "title": "The Heart of Yoga: Developing a Personal Practice",
    "authors": "T.K.V. Desikachar",
    "cover": "https://covers.openlibrary.org/b/id/1650716-M.jpg",
    "category": "Yoga",
    "status": "want"
  },
  {
    "id": 36,
    "title": "Atomic Habits",
    "authors": "James Clear",
    "cover": "https://covers.openlibrary.org/b/id/12539702-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 37,
    "title": "Man's Search for Meaning",
    "authors": "Viktor E. Frankl",
    "cover": "https://covers.openlibrary.org/b/id/11203708-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 38,
    "title": "The 7 Habits of Highly Effective People",
    "authors": "Stephen R. Covey",
    "cover": "https://covers.openlibrary.org/b/id/10079937-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 39,
    "title": "Can't Hurt Me",
    "authors": "David Goggins",
    "cover": "",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 40,
    "title": "Mindset: The New Psychology of Success",
    "authors": "Carol S. Dweck",
    "cover": "https://covers.openlibrary.org/b/id/746414-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 41,
    "title": "Grit: The Power of Passion and Perseverance",
    "authors": "Angela Duckworth",
    "cover": "https://covers.openlibrary.org/b/id/7438753-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 42,
    "title": "Deep Work",
    "authors": "Cal Newport",
    "cover": "https://covers.openlibrary.org/b/id/7988607-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 43,
    "title": "Think and Grow Rich",
    "authors": "Napoleon Hill",
    "cover": "https://covers.openlibrary.org/b/id/14542536-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 44,
    "title": "The Power of Now",
    "authors": "Eckhart Tolle",
    "cover": "https://covers.openlibrary.org/b/id/551262-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 45,
    "title": "How to Win Friends and Influence People",
    "authors": "Dale Carnegie",
    "cover": "https://covers.openlibrary.org/b/id/13314878-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 46,
    "title": "The Psychology of Money",
    "authors": "Morgan Housel",
    "cover": "https://covers.openlibrary.org/b/id/10389354-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 47,
    "title": "Extreme Ownership",
    "authors": "Jocko Willink, Leif Babin",
    "cover": "https://covers.openlibrary.org/b/id/12835042-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 48,
    "title": "The Subtle Art of Not Giving a Fuck",
    "authors": "Mark Manson",
    "cover": "",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 49,
    "title": "Awaken the Giant Within",
    "authors": "Tony Robbins",
    "cover": "https://covers.openlibrary.org/b/id/4002352-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 50,
    "title": "The Four Agreements",
    "authors": "Don Miguel Ruiz",
    "cover": "https://covers.openlibrary.org/b/id/924521-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 51,
    "title": "Daring Greatly",
    "authors": "Brené Brown",
    "cover": "https://covers.openlibrary.org/b/id/7367250-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 52,
    "title": "Start with Why",
    "authors": "Simon Sinek",
    "cover": "https://covers.openlibrary.org/b/id/6395237-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 53,
    "title": "The Alchemist",
    "authors": "Paulo Coelho",
    "cover": "https://covers.openlibrary.org/b/id/11556106-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 54,
    "title": "The War of Art",
    "authors": "Steven Pressfield",
    "cover": "https://covers.openlibrary.org/b/id/288439-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 55,
    "title": "Drive: The Surprising Truth About What Motivates Us",
    "authors": "Daniel H. Pink",
    "cover": "https://covers.openlibrary.org/b/id/6404786-M.jpg",
    "category": "Self-Motivation & Personal Development",
    "status": "want"
  },
  {
    "id": 56,
    "title": "Being and Nothingness",
    "authors": "Jean-Paul Sartre",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 57,
    "title": "Being and Time",
    "authors": "Martin Heidegger",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 58,
    "title": "The Myth of Sisyphus",
    "authors": "Albert Camus",
    "cover": "https://covers.openlibrary.org/b/id/12726570-M.jpg",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 59,
    "title": "The Stranger",
    "authors": "Albert Camus",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 60,
    "title": "Fear and Trembling",
    "authors": "Søren Kierkegaard",
    "cover": "https://covers.openlibrary.org/b/id/7282015-M.jpg",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 61,
    "title": "Either/Or",
    "authors": "Søren Kierkegaard",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 62,
    "title": "Thus Spoke Zarathustra",
    "authors": "Friedrich Nietzsche",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 63,
    "title": "The Ethics of Ambiguity",
    "authors": "Simone de Beauvoir",
    "cover": "https://covers.openlibrary.org/b/id/14956458-M.jpg",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 64,
    "title": "Nausea",
    "authors": "Jean-Paul Sartre",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 65,
    "title": "Existentialism Is a Humanism",
    "authors": "Jean-Paul Sartre",
    "cover": "",
    "category": "Existential Philosophy",
    "status": "want"
  },
  {
    "id": 66,
    "title": "Principles of Mathematical Analysis",
    "authors": "Walter Rudin",
    "cover": "https://covers.openlibrary.org/b/id/55297-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 67,
    "title": "Linear Algebra Done Right",
    "authors": "Sheldon Axler",
    "cover": "https://covers.openlibrary.org/b/id/246056-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 68,
    "title": "Introduction to Linear Algebra",
    "authors": "Gilbert Strang",
    "cover": "https://covers.openlibrary.org/b/id/725050-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 69,
    "title": "Calculus",
    "authors": "Michael Spivak",
    "cover": "https://covers.openlibrary.org/b/id/8626015-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 70,
    "title": "Probability and Measure",
    "authors": "Patrick Billingsley",
    "cover": "https://covers.openlibrary.org/b/id/8747044-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 71,
    "title": "A First Course in Probability",
    "authors": "Sheldon Ross",
    "cover": "https://covers.openlibrary.org/b/id/88605-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 72,
    "title": "All of Statistics",
    "authors": "Larry Wasserman",
    "cover": "https://covers.openlibrary.org/b/id/245123-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 73,
    "title": "Convex Optimization",
    "authors": "Stephen Boyd, Lieven Vandenberghe",
    "cover": "https://covers.openlibrary.org/b/id/8633062-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 74,
    "title": "Abstract Algebra",
    "authors": "David S. Dummit, Richard M. Foote",
    "cover": "https://covers.openlibrary.org/b/id/10482305-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 75,
    "title": "Topology",
    "authors": "James R. Munkres",
    "cover": "https://covers.openlibrary.org/b/id/88212-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 76,
    "title": "Real and Complex Analysis",
    "authors": "Walter Rudin",
    "cover": "https://covers.openlibrary.org/b/id/14403548-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 77,
    "title": "Partial Differential Equations",
    "authors": "Lawrence C. Evans",
    "cover": "https://covers.openlibrary.org/b/id/621450-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 78,
    "title": "Ordinary Differential Equations",
    "authors": "Vladimir I. Arnold",
    "cover": "https://covers.openlibrary.org/b/id/2225310-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 79,
    "title": "Introduction to Probability",
    "authors": "Dimitri P. Bertsekas, John N. Tsitsiklis",
    "cover": "https://covers.openlibrary.org/b/id/8104980-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 80,
    "title": "Concrete Mathematics",
    "authors": "Ronald L. Graham, Donald E. Knuth, Oren Patashnik",
    "cover": "https://covers.openlibrary.org/b/id/135182-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 81,
    "title": "How to Prove It: A Structured Approach",
    "authors": "Daniel J. Velleman",
    "cover": "https://covers.openlibrary.org/b/id/339684-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 82,
    "title": "Naive Set Theory",
    "authors": "Paul R. Halmos",
    "cover": "https://covers.openlibrary.org/b/id/245169-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 83,
    "title": "Finite-Dimensional Vector Spaces",
    "authors": "Paul R. Halmos",
    "cover": "",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 84,
    "title": "Introduction to Graph Theory",
    "authors": "Douglas B. West",
    "cover": "",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 85,
    "title": "Elementary Number Theory",
    "authors": "David M. Burton",
    "cover": "https://covers.openlibrary.org/b/id/62695-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 86,
    "title": "Numerical Linear Algebra",
    "authors": "Lloyd N. Trefethen, David Bau III",
    "cover": "https://covers.openlibrary.org/b/id/698658-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 87,
    "title": "Numerical Recipes",
    "authors": "William H. Press",
    "cover": "https://covers.openlibrary.org/b/id/6868098-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 88,
    "title": "Brownian Motion and Stochastic Calculus",
    "authors": "Ioannis Karatzas, Steven E. Shreve",
    "cover": "https://covers.openlibrary.org/b/id/3966979-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 89,
    "title": "Measure, Integration & Real Analysis",
    "authors": "Sheldon Axler",
    "cover": "",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 90,
    "title": "Functional Analysis",
    "authors": "Walter Rudin",
    "cover": "https://covers.openlibrary.org/b/id/55298-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 91,
    "title": "Differential Geometry of Curves and Surfaces",
    "authors": "Manfredo P. do Carmo",
    "cover": "",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 92,
    "title": "Complex Analysis",
    "authors": "Lars V. Ahlfors",
    "cover": "https://covers.openlibrary.org/b/id/53190-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 93,
    "title": "Introduction to Algorithms",
    "authors": "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
    "cover": "https://covers.openlibrary.org/b/id/2341462-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 94,
    "title": "Gödel, Escher, Bach: An Eternal Golden Braid",
    "authors": "Douglas R. Hofstadter",
    "cover": "https://covers.openlibrary.org/b/id/14368453-M.jpg",
    "category": "Mathematics",
    "status": "want"
  },
  {
    "id": 95,
    "title": "What Is Mathematics?",
    "authors": "Richard Courant, Herbert Robbins",
    "cover": "https://covers.openlibrary.org/b/id/123325-M.jpg",
    "category": "Mathematics",
    "status": "want"
  }
]
