# How to Add Your Books with ISBN Numbers

## Quick Start

Open `src/lib/books.ts` and add your books to the `BOOKS` array.

## Example

```typescript
export const BOOKS: Book[] = [
  {
    title: "Crimson Ink: Selected Poems",
    year: "2024",
    publisher: "The Aleph Press",
    isbn: "978-0-12-345678-9",
    description: "A collection of poems exploring memory, language, and the weight of words that stay with us long after they're written.",
    type: "Poetry Collection",
    pages: 120,
    available: true,
  },
  {
    title: "The Architecture of Silence",
    year: "2023",
    publisher: "Karachi Literary House",
    isbn: "978-0-98-765432-1",
    description: "Essays on language, craft, and what happens in the spaces between sentences.",
    type: "Essay Collection",
    pages: 240,
    available: true,
  },
  {
    title: "First Light",
    year: "2021",
    publisher: "Independent Press",
    // No ISBN for this chapbook
    description: "A debut chapbook of early poems. Limited edition, hand-bound.",
    type: "Chapbook",
    pages: 48,
    available: false, // Out of print
  },
];
```

## Fields Explained

### Required Fields:
- **title** - The book's title
- **year** - Publication year (as string, e.g., "2024")
- **publisher** - Publisher name
- **description** - Brief description of the book
- **type** - Type of book (examples: "Poetry Collection", "Novel", "Essay Collection", "Chapbook", "Anthology")
- **available** - `true` if currently available, `false` if out of print

### Optional Fields:
- **isbn** - ISBN-13 number (format: "978-X-XX-XXXXXX-X")
  - If no ISBN exists, just omit this field
- **pages** - Number of pages
  - If you don't know or want to hide this, omit the field

## ISBN Format

Use the standard ISBN-13 format with hyphens:
- ✅ Good: `"978-0-12-345678-9"`
- ❌ Bad: `"9780123456789"` (missing hyphens)
- ❌ Bad: `978-0-12-345678-9` (missing quotes)

## Book Types

Common types you might use:
- "Poetry Collection"
- "Chapbook"
- "Essay Collection"
- "Novel"
- "Short Story Collection"
- "Anthology" (if you edited/curated)
- "Translation"
- "Memoir"

## After Adding Books

1. Save `src/lib/books.ts`
2. The books page will automatically update
3. Books are automatically sorted by year (newest first)
4. ISBNs will display on desktop view
5. Out-of-print books show a special badge

## Testing

Run the dev server:
```bash
npm run dev
```

Then visit: http://localhost:3000/books

## Questions?

The Books page will show:
- ✅ Book title and publisher
- ✅ ISBN (if provided)
- ✅ Description
- ✅ Page count (if provided)
- ✅ "Out of print" badge (if `available: false`)
- ✅ Ordering information footer
