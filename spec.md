# Cognitive Math Online Class

## Current State
- Public HomePage at `/` with hero, features, courses, testimonials, CTA sections
- Admin dashboard at `/admin/dashboard` (Internet Identity protected, role=admin)
- Teacher, Student, Parent dashboards all protected by Internet Identity login
- No way to edit the homepage content without code changes

## Requested Changes (Diff)

### Add
- A new route `/site-editor` with a password login screen
- Two hardcoded editor accounts: `editor1` / `editor2`, each with their own password (`editor1pass` / `editor2pass`). These are stored in frontend localStorage only -- no backend needed.
- A "Site Editor Dashboard" accessible after login that lets the user edit key visible sections of the HomePage:
  - Hero: headline text, subheadline/tagline, description paragraph, CTA button label
  - Stats bar: 4 stat values and their labels
  - About section: intro paragraph, bullet-point list items
  - Teacher profile: name, title, qualifications list
  - Courses grid: each course card (icon, grade, subject, boards)
  - Testimonials: each testimonial (name, role, quote, rating)
  - CTA section: heading and paragraph text
- Edited content is saved to `localStorage` so it persists across refreshes
- HomePage reads from the same `localStorage` keys (falling back to defaults if not set)
- A "Preview" button in the editor that opens `/` in a new tab
- A "Logout" button in the editor header
- A link/button visible on the HomePage (subtle, at the very bottom footer) that goes to `/site-editor` -- labeled "Edit Site"

### Modify
- `HomePage.tsx`: Instead of using hardcoded strings, read section content from a shared `useSiteContent` hook that reads from localStorage (with defaults)
- `App.tsx`: Add the `/site-editor` route

### Remove
- Nothing removed
