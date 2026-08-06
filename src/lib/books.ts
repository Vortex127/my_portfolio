// Book data structure
export type Book = {
  title: string;
  year: string;
  publisher: string;
  isbn?: string;
  description: string;
  type: string;
  pages?: number;
  available: boolean;
};

// Published books
export const BOOKS: Book[] = [
  {
    title: "I am not what I show",
    year: "2024",
    publisher: "Aspiring Pens",
    isbn: "978-9-69-224002-4",
    description: "A collection exploring identity, perception, and the masks we wear.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Secrets: An Anthology of Letters, Poems, and Microtales",
    year: "2024",
    publisher: "Daastan Publications",
    isbn: "978-9-69-696504-6",
    description: "An assemblage of intimate letters, poetry, and microtales exploring what remains unspoken by writers from all around Pakistan",
    type: "Anthology",
    available: true,
  },
  {
    title: "The Unshared",
    year: "2024",
    publisher: "The Write Order Publications",
    isbn: "978-8-19-490388-8",
    description: "A collection of untold stories and unshared moments captured in verse.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Resonance of Words",
    year: "2024",
    publisher: "Author's Attic",
    isbn: "978-9-69-696802-3",
    description: "Poetry that resonates with the echoes of language and meaning.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Between The Lines",
    year: "2024",
    publisher: "The Writer's Sanctuary",
    isbn: "978-3-42-248947-9",
    description: "Reading between the lines of poetry, prose, and everything in between.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Maverick Vol. 2",
    year: "2024",
    publisher: "Maverick Publications",
    isbn: "978-9-69-226947-6",
    description: "For a project to be claimed as the Biggest Anthology of Pakistan, the term 'Maverick' got favored: every writer stands distinguished in one's own way that shows the contrast of observation, preference of words & utterances, yielding the introspections, and the manifestation of concerns, with the ordinary mindset. A gift, indeed.",
    type: "Anthology",
    available: true,
  },
  {
    title: "3 A.M.: An Anthology",
    year: "2024",
    publisher: "Skyline Publications",
    isbn: "979-8-73-844583-5",
    description: "Late-night thoughts and the poetry of insomnia.",
    type: "Anthology",
    available: true,
  },
  {
    title: "More Than Just a Woman",
    year: "2024",
    publisher: "Litlight Publications",
    isbn: "979-8-36-981696-7",
    description: "Celebrating the multifaceted identity and strength of women through words.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Forever as we Know it",
    year: "2024",
    publisher: "Spectrum of Thoughts",
    isbn: "978-9-35-452368-7",
    description: "Exploring the concept of forever through poetry and prose. This Anthology is a melody of memories. The writers have beautifully described every emotion through their write-ups.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Symphony of Life",
    year: "2024",
    publisher: "Author's Attic",
    isbn: "978-9-69-696802-3",
    description: "The rhythms, harmonies, and movements of life composed in verse.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Beautiful & Doomed",
    year: "2024",
    publisher: "Aspiring Pens",
    isbn: "978-9-69-224003-1",
    description: "A collection exploring beauty in its most fragile and fleeting forms.",
    type: "Anthology",
    available: true,
  },
  {
    title: "Modern Book of Poetry",
    year: "2024",
    publisher: "Aspiring Pens",
    isbn: "978-9-69-224011-6",
    description: "Contemporary voices shaping the landscape of modern poetry.",
    type: "Anthology",
    available: true,
  },
];

export function getAllBooks(): Book[] {
  return BOOKS.sort((a, b) => Number(b.year) - Number(a.year));
}
