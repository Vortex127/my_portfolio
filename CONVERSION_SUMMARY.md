# Portfolio Conversion Summary

## Overview
Successfully converted the portfolio from a dual Writer/Engineer identity to a **writing-focused literary portfolio**.

## Changes Made

### 1. Homepage (`src/app/page.tsx`)
- **Title**: "Writer / Engineer" → "Writer"
- **Hero text**: "writes & ships" → "writes."
- **Hero quote**: Removed code/compiler references, replaced with writing-focused message
- **Visual**: Replaced Terminal illustration with Quill illustration
- **About section**: 
  - Removed all mentions of code, terminal, software development
  - Rewrote to focus on writing craft and literary work
  - Updated from "6 years writing, 3 years coding" to "six years publishing in literary quarterlies"
- **Skills section**:
  - Removed entire "Engineering" column (React, TypeScript, Node.js, Firebase, etc.)
  - Replaced with "Literary Forms" (Poetry, Essays, Narrative, Reviews, Editorial)
  - Kept "Professional Writing" (Content Strategy, Copywriting, Feature Writing)
  - Removed "Technical Writing" sub-category
- **Section numbering**: Updated from § 04 to § 03 for Correspondence

### 2. Navigation (`src/components/site-chrome.tsx`)
- **Removed**: Projects link from main navigation
- Navigation now: Index / Publications / Correspondence

### 3. Metadata & SEO (`src/app/layout.tsx`)
- **Title**: "Writer / Engineer" → "Writer"
- **Description**: Removed "software developer" and "code" references
- **OpenGraph**: Updated to focus on writing and literary work only

### 4. Publications Page (`src/app/publications/page.tsx`)
- **Metadata**: Removed "technical journals" from description
- **Fallback entries**: Updated to remove engineering/code references:
  - "Syntactic Sugar" (UI copy essay) → "The Weight of Words"
  - "Architecture of Meaning in Code" → "The Architecture of Meaning"
  - "Compile" → "Between Languages"
  - "Documentation as Core Product" → "On Form and Function"
  - "On Working in Two Languages" (poems & PRs) → "On Language as Craft"
- All entries now focus purely on literary craft

### 5. Contact Page (`src/app/contact\page.tsx`)
- **Section numbering**: Updated from § 04 to § 03 for consistency

### 6. Project Files - ARCHIVED
- **Created**: `content/_archived_projects/` folder
- **Moved files**:
  - cogni-ai.mdx (AI platform)
  - fiestacarts.mdx (mobile app FYP)
  - healthify.mdx (healthcare platform)
  - nexocard.mdx (flashcard app)
- **Left empty**: `content/projects/` folder
- **Created**: Archive README documenting what was moved and why

### 7. README.md
- Complete rewrite focusing on literary portfolio
- Removed all React/Vite boilerplate
- New description emphasizes published poetry and editorial work

### 8. package.json
- **Name**: "tanstack_start_ts" → "asfand_portfolio"

## Files Still Present (Not Linked)
The following files still exist in the codebase but are no longer accessible via navigation:

- `/src/app/projects/page.tsx` - Projects listing page
- `/src/app/projects/[slug]/page.tsx` - Individual project pages
- `/src/lib/projects.ts` - Project data management
- `/src/components/layouts/project-layout.tsx` - Project-specific layout component

**These can be safely deleted if desired**, or kept as a safety backup.

## What's Ready For You

### Publication IBAN Numbers
You mentioned wanting to add publication names and IBAN numbers to show them officially. Here's what you need to do:

1. **For existing MDX publications** in `content/publications/`:
   - Open each `.mdx` file
   - Add an `iban` field to the frontmatter:
     ```yaml
     ---
     title: "Your Title"
     venue: "Literary Journal Name"
     year: "2024"
     kind: "Poetry"
     excerpt: "..."
     iban: "YOUR-IBAN-NUMBER-HERE"
     ---
     ```

2. **Update the publication layout** to display IBAN if present:
   - Edit `src/components/layouts/article-layout.tsx` (or poem-layout/manual-layout)
   - Add IBAN display in the metadata section

3. **If you want IBAN on the publications list page**:
   - Edit `src/app/publications/page.tsx`
   - Add IBAN to the table/list display

**Would you like me to add this IBAN functionality now, or would you prefer to provide the publication details first?**

## Testing Recommendations

1. Run `npm run dev` to start the development server
2. Visit homepage and verify all engineering references are gone
3. Check Publications page
4. Verify Projects link is removed from navigation
5. Try accessing `/projects` URL directly (should still work but not linked)

## Next Steps

When you're ready to add your official publications:
1. Share the publication names and their IBAN numbers
2. I'll update the MDX files and add IBAN display functionality
3. Update the fallback entries or replace them with your actual publications
