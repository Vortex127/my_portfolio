# Portfolio Restructure Summary

## New Structure: Portfolio + Books

Your portfolio now has **two distinct sections** to showcase your writing:

### 1. **Portfolio** (`/portfolio`)
- **Purpose**: Individual published pieces (poems, essays, articles, criticism)
- **Content**: MDX files in `content/portfolio/`
- **Features**: Full text reading, venue information, publication year, categorization by type
- **Current files**: 10 existing pieces already migrated

### 2. **Books** (`/books`)  
- **Purpose**: Full-length published books with ISBN numbers
- **Data source**: `src/lib/books.ts` (easy to edit array)
- **Features**: ISBN display, publisher info, page count, availability status, ordering information
- **Current state**: Empty, ready for your data

---

## Navigation Structure

**Updated Navigation:**
- Index (Homepage)
- Portfolio (Individual pieces)
- Books (Published books with ISBNs)
- Correspondence (Contact)

The old "Publications" has been split into these two focused sections.

---

## How to Add Your Books

Edit `src/lib/books.ts` and add your books to the `BOOKS` array:

```typescript
export const BOOKS: Book[] = [
  {
    title: "Your Book Title",
    year: "2024",
    publisher: "Publisher Name",
    isbn: "978-0-12-345678-9",
    description: "A brief description of the book and what it's about.",
    type: "Poetry Collection", // or "Novel", "Essay Collection", etc.
    pages: 120,
    available: true, // Set to false if out of print
  },
  // Add more books...
];
```

### ISBN Format
- Use the standard ISBN-13 format: `978-X-XX-XXXXXX-X`
- If a book doesn't have an ISBN, you can omit the field or set it to `undefined`

---

## What Changed

### Files Moved/Created:
- ✅ `/publications` → `/portfolio` (renamed and updated)
- ✅ Created `/books` page with ISBN support
- ✅ `content/publications/` → `content/portfolio/` (MDX files)
- ✅ Created `src/lib/books.ts` for book data
- ✅ Updated navigation in `site-chrome.tsx`
- ✅ Updated homepage links

### Content Organization:
```
content/
├── portfolio/           # Individual pieces (10 MDX files)
├── projects/            # Empty (archived projects)
└── _archived_projects/  # Your old engineering projects
```

### Library Files:
```
src/lib/
├── content.ts   # Handles portfolio MDX files
├── books.ts     # Handles books data (NEW)
└── projects.ts  # Old projects (unused but kept)
```

---

## Next Steps

### To Add Your Books:

1. Open `src/lib/books.ts`
2. Add your books to the `BOOKS` array with all details
3. Include ISBN numbers where available
4. Set `available: false` for out-of-print titles

### To Add/Edit Portfolio Pieces:

1. Add/edit MDX files in `content/portfolio/`
2. Use existing files as templates
3. Frontmatter required:
   ```yaml
   ---
   title: "Title"
   venue: "Where Published"
   year: "2024"
   kind: "Poetry" # or Essay, Criticism, etc.
   type: "poem" # or article, manual
   excerpt: "Brief description"
   ---
   ```

---

## Pages Overview

### `/portfolio` (Portfolio Page)
- Shows individual published pieces
- Sorted by recency
- Each piece can be clicked to read full text
- Displays venue, year, type, excerpt

### `/books` (Books Page)  
- Shows published books only
- Displays ISBN, publisher, page count
- Includes ordering information section
- Shows "out of print" status if applicable
- Empty state shows "catalogue in preparation" message

### Homepage
- Links to both Portfolio and Books
- Updated descriptions to reflect new structure

---

## Testing

Run the dev server to test:
```bash
npm run dev
```

Then visit:
- http://localhost:3000/ (homepage)
- http://localhost:3000/portfolio (individual pieces)
- http://localhost:3000/books (published books)
- http://localhost:3000/contact (unchanged)

---

## Ready to Use! 🎉

The structure is complete and ready for your book data. Just add your books with their ISBN numbers to `src/lib/books.ts` and they'll appear automatically on the Books page.
