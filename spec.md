# Cognitive Math Online Class

## Current State
- Full platform with Home, Courses, Demo Registration, Student Dashboard, Parent Dashboard, and Admin Dashboard.
- Admin Dashboard has full CRUD: create/delete courses, schedule classes with Zoom links, upload worksheets, add test results, manage students/payments, review demo registrations.
- No teacher-specific view exists; there is only admin (edit) and student/parent (limited personal) views.

## Requested Changes (Diff)

### Add
- **TeacherDashboard page** (`/teacher/dashboard`): A read-only "second tier" view for the teacher. Displays all the same data the admin manages — courses (with timing, members count, amount, Zoom link), scheduled classes, worksheets, test results, students, payments — but with no create/edit/delete controls. Teacher can view and navigate but not modify anything.
- **Route** `/teacher/dashboard` wired into App.tsx router.
- **Nav link** in Layout that shows "Teacher View" link visible to admin users (so admin can preview what the teacher sees).

### Modify
- `Layout.tsx`: Add a "Teacher View" nav link accessible to admins (so they can toggle between admin dashboard and teacher preview).

### Remove
- Nothing removed.

## Implementation Plan
1. Create `src/frontend/src/pages/TeacherDashboard.tsx` — read-only page with tabs: Courses, Schedules, Materials, Test Results, Students. Uses existing query hooks. No mutation hooks. Protected with `requiredRole="admin"` (admin can view teacher preview) OR accessible to a future "teacher" role.
2. Add `/teacher/dashboard` route in `App.tsx`.
3. Add "Teacher View" link in `Layout.tsx` for admin users.

## UX Notes
- Teacher view should feel clean and read-only — no "Add", "Delete", "Upload" buttons.
- Same teal visual language as the rest of the app.
- Labeled clearly as "Teacher Preview" so admin knows this is the teacher's perspective.
- Courses should show: name, grade, board, session type, timing, and ideally members count + amount if those fields exist.
