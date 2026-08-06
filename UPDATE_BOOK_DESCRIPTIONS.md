# Update Book Descriptions

All 12 books have been added to your portfolio! Here's how to update their descriptions:

## How to Update

1. Open: `src/lib/books.ts`
2. Find the book you want to update
3. Replace the `description:` text with your actual description
4. Save the file

---

## Your Books (Ready to Update)

### 1. I am not what I show
**Publisher**: Aspiring Pens  
**ISBN**: 978-9-69-224002-4  
**Current description**: "A collection exploring identity, perception, and the masks we wear."

### 2. Secrets: An Anthology of Letters, Poems, and Microtales
**Publisher**: Daastan Publications  
**ISBN**: 978-9-69-696504-6  
**Current description**: "An anthology of intimate letters, poetry, and microtales exploring what remains unspoken."

### 3. The Unshared
**Publisher**: The Write Order Publications  
**ISBN**: 978-8-19-490388-8  
**Current description**: "A collection of untold stories and unshared moments captured in verse."

### 4. Resonance of Words
**Publisher**: Author's Attic  
**ISBN**: 978-9-69-696802-3  
**Current description**: "Poetry that resonates with the echoes of language and meaning."

### 5. Between The Lines
**Publisher**: The Writer's Sanctuary  
**ISBN**: 978-3-42-248947-9  
**Current description**: "Reading between the lines of poetry, prose, and everything in between."

### 6. Maverick Vol. 2
**Publisher**: Maverick Publications  
**ISBN**: 978-9-69-226947-6  
**Current description**: "The second volume of unconventional voices and maverick perspectives."

### 7. 3 A.M.: An Anthology
**Publisher**: Skyline Publications  
**ISBN**: 979-8-73-844583-5  
**Current description**: "Late-night thoughts and the poetry of insomnia."

### 8. More Than Just a Woman
**Publisher**: Litlight Publications  
**ISBN**: 979-8-36-981696-7  
**Current description**: "Celebrating the multifaceted identity and strength of women through words."

### 9. Forever as we Know it
**Publisher**: Spectrum of Thoughts  
**ISBN**: 978-9-35-452368-7  
**Current description**: "Exploring the concept of forever through poetry and prose."

### 10. Symphony of Life
**Publisher**: Author's Attic  
**ISBN**: 978-9-69-696802-3  
**Current description**: "The rhythms, harmonies, and movements of life composed in verse."

### 11. Beautiful & Doomed
**Publisher**: Aspiring Pens  
**ISBN**: 978-9-69-224003-1  
**Current description**: "A collection exploring beauty in its most fragile and fleeting forms."

### 12. Modern Book of Poetry
**Publisher**: Aspiring Pens  
**ISBN**: 978-9-69-224011-6  
**Current description**: "Contemporary voices shaping the landscape of modern poetry."

---

## Example: How to Update a Description

Find this in `src/lib/books.ts`:

```typescript
{
  title: "I am not what I show",
  year: "2024",
  publisher: "Aspiring Pens",
  isbn: "978-9-69-224002-4",
  description: "A collection exploring identity, perception, and the masks we wear.",
  type: "Anthology",
  available: true,
},
```

Replace the description text:

```typescript
{
  title: "I am not what I show",
  year: "2024",
  publisher: "Aspiring Pens",
  isbn: "978-9-69-224002-4",
  description: "YOUR NEW DESCRIPTION HERE - Write anything you want about this book.",
  type: "Anthology",
  available: true,
},
```

Save the file and the website will automatically update!

---

## Other Fields You Can Update

### Year
If any books were published in different years:
```typescript
year: "2023",  // or "2022", etc.
```

### Type
Current all set as "Anthology", but you can change to:
- "Poetry Collection"
- "Novel"
- "Essay Collection"
- "Chapbook"
- etc.

### Pages
Add page count if you want:
```typescript
pages: 120,
```

### Available
Set to false if out of print:
```typescript
available: false,
```

---

## View Your Books

Run the development server:
```bash
npm run dev
```

Visit: http://localhost:3000/books

You'll see all 12 books beautifully displayed with their ISBNs!

---

## Notes

- I added placeholder descriptions for all books
- All are set as "Anthology" type (you can change this)
- All are set to year "2024" (update if needed)
- All ISBNs are formatted correctly with hyphens
- Update descriptions whenever you're ready!
