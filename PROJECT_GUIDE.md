# World Mission High School Website Project Guide

## 1. Project Summary

This project is a school website and internal portal system for World Mission High School. It combines:

- a public-facing website for students, parents, and visitors
- academic and admissions pages
- sports and clubs pages
- internal dashboards for school staff

The project is built as a Next.js App Router application and currently works mostly as a frontend-first system with local UI state. Some internal dashboards save data in the browser, but there is no real backend database or production authentication yet.

## 2. Main Goals of the Project

The project is designed to cover the full school website experience from start to end:

- present the school publicly
- explain academics, admissions, and school life
- showcase sports, clubs, library, infrastructure, and media
- provide internal dashboards for school roles
- prepare the codebase for future backend integration

## 3. Technology Stack

- Framework: Next.js 16
- Language: TypeScript
- UI: React 19
- Styling: Tailwind CSS 4
- Icons: Material Symbols and Lucide where needed
- Linting: ESLint

Core scripts from [package.json](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/package.json):

- `npm run dev` starts the development server
- `npm run build` creates a production build
- `npm run start` runs the production server
- `npm run lint` runs ESLint

## 4. How the Project Starts

### Install dependencies

```bash
npm install
```

### Start the app

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## 5. Project Structure

Main source folders:

- [src/app](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app): all routes and pages
- [src/components](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components): shared UI and feature components
- [src/data](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data): data for sports, clubs, and mock content
- [src/lib](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/lib): utility helpers
- [public](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/public): static assets such as images and videos

Important shared files:

- [src/app/layout.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/layout.tsx): global app layout
- [src/app/globals.css](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/globals.css): global styles
- [src/components/layout/Header.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/layout/Header.tsx): main site navigation
- [src/components/layout/Footer.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/layout/Footer.tsx): footer

## 6. Public Website Modules

### Homepage

- Route: `/`
- File: [src/app/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/page.tsx)
- Includes the hero section, now using video instead of the old image background

### About Section

- `/about/history`
- `/about/mission-vision`
- `/about/administration`
- `/about/community-impact`
- `/about/infrastructure`

These pages explain the school identity, mission, leadership, impact, and campus facilities.

### Academics Section

- `/academics`
- `/academics/teachers`
- `/academics/homework`
- `/academics/results`
- `/academics/exams`
- `/academics/timetable`
- `/academics/tvet`
- `/academics/library`

This section presents academic life, teachers, study resources, results access pages, and the library.

### Admissions Section

- `/admissions`
- `/admissions/apply-online`
- `/admissions/opportunities`

This section handles school entry information and the online application interface.

### Sports Section

- `/sports`
- `/sports/football`
- `/sports/volleyball`
- `/sports/basketball`

Sports pages are data-driven and use:

- [src/components/sports/SportPage.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/sports/SportPage.tsx)
- [src/data/sportsData.ts](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data/sportsData.ts)

They include:

- team overview
- recent results
- roster
- standings

### Clubs Section

- `/clubs`
- `/clubs/[club]`
- `/clubs/register`

Clubs are also data-driven and use:

- [src/components/clubs/ClubPage.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/clubs/ClubPage.tsx)
- [src/data/clubsData.ts](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data/clubsData.ts)

They include:

- club landing page
- club detail pages
- online club registration page

### Media and Other Pages

- `/media/news`
- `/media/gallery`
- `/contact`
- `/partnership`

## 7. Internal Dashboards

These routes behave like internal portals. They are frontend dashboards for now.

### Admin Dashboard

- Route: `/admin`
- File: [src/app/admin/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/admin/page.tsx)

Purpose:

- central hub for internal portals
- quick operations overview
- access to teacher, discipline, library, and student-related modules

### Teacher Dashboard

- Route: `/teacher/dashboard`
- File: [src/app/teacher/dashboard/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/teacher/dashboard/page.tsx)

Purpose:

- assign homework per class
- create class assignments
- track syllabus coverage
- share study materials

Important limitation:

- no grading is included here because grading is handled by another system

### Discipline Master Dashboard

- Route: `/discipline-master/dashboard`
- File: [src/app/discipline-master/dashboard/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/discipline-master/dashboard/page.tsx)

Purpose:

- manage attendance
- view incidents and follow-up actions

### Librarian Dashboard

- Route: `/librarian/dashboard`
- File: [src/app/librarian/dashboard/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/librarian/dashboard/page.tsx)

Purpose:

- manage books
- track loans
- handle requests
- manage fines

### Student Portal

- Login: `/student/login`
- Dashboard: `/student/dashboard`

Files:

- [src/app/student/login/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/student/login/page.tsx)
- [src/app/student/dashboard/page.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app/student/dashboard/page.tsx)

Important note:

- the student dashboard is no longer linked publicly in the main site navigation
- it currently uses browser session storage for access flow

## 8. Data and State Strategy

The project currently uses three main patterns:

### Static page routes

Many pages are plain page components under [src/app](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app).

### Data-driven pages

Feature data is stored in:

- [src/data/sportsData.ts](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data/sportsData.ts)
- [src/data/clubsData.ts](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data/clubsData.ts)
- [src/data/mockData.ts](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data/mockData.ts)

This keeps repeated content out of page components and makes expansion easier.

### Local browser persistence

Some internal dashboards use browser storage:

- `localStorage` for teacher and librarian dashboard data
- `sessionStorage` for the student session flow

This means the app behaves like a working prototype, but not like a real multi-user backend system yet.

## 9. Reusable Component Areas

Important reusable feature components:

- [src/components/sports/SportPage.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/sports/SportPage.tsx)
- [src/components/clubs/ClubPage.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/clubs/ClubPage.tsx)

Shared layout components:

- [src/components/layout/Header.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/layout/Header.tsx)
- [src/components/layout/Footer.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/layout/Footer.tsx)

Shared UI primitives:

- [src/components/ui](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/ui)

## 10. How to Add New Features

Typical development flow in this project:

1. Create a route in [src/app](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/app)
2. If content repeats, move it into [src/data](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/data)
3. If layout repeats, create a reusable component in [src/components](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components)
4. Add or update navigation in [src/components/layout/Header.tsx](d:/Advanced%20Real%20World%20Project/School%20Website/school-website/src/components/layout/Header.tsx)
5. Run lint or route checks

For new internal portals, follow the same pattern used by:

- admin
- teacher
- discipline master
- librarian

## 11. Current Limitations

The project is already broad, but these parts are still prototype-level:

- no backend database
- no real authentication provider
- most forms are frontend-only
- local browser persistence is not shared across users
- student security and staff security are not production-ready
- teacher dashboard intentionally excludes grading

## 12. Recommended Next Phase

If this project is being moved toward production, the next work should be:

1. add real authentication for students and staff
2. add a backend database
3. connect forms to server actions or API routes
4. replace local storage state with shared persistent data
5. add role-based access control
6. add audit logging for sensitive actions such as attendance and registration

## 13. Recommended Production Architecture

The best next architecture for this project is a full-stack Next.js setup inside the same codebase.

Recommended stack:

- Next.js App Router
- Route Handlers for APIs
- Server Actions where useful
- PostgreSQL database
- Prisma ORM
- NextAuth/Auth.js or custom JWT authentication
- Redis for caching, session support, and rate limiting
- Cloud storage for media and uploaded files

Why this fits this project:

- one codebase for frontend and backend
- easier deployment and maintenance
- direct integration between UI and backend logic
- good balance for a medium-size school system

Suggested responsibility split:

- App Router pages for public pages, dashboards, and protected portal routes
- Route Handlers for external-style API endpoints and integrations
- Server Actions for tightly coupled form submissions such as admissions, club registration, and teacher content publishing
- PostgreSQL for users, students, staff, clubs, sports, attendance, applications, library records, and audit logs
- Prisma for schema management and typed database access
- Auth layer for student, teacher, librarian, discipline master, and admin roles
- Redis for session acceleration, short-term caching, OTP/rate limiting, and expensive dashboard query caching
- Cloud storage for hero videos, gallery images, documents, library attachments, study materials, and application uploads

### Recommended System Architecture

```text
Clients
 ├── Public website visitors
 ├── Students
 ├── Teachers
 ├── Librarians
 ├── Discipline staff
 └── Admins

Frontend
 └── Next.js App Router UI

Backend Layer
 ├── Auth & Session Service
 ├── User & Role Management
 ├── Public CMS Service
 ├── Admissions Service
 ├── Club Registration Service
 ├── Teacher Service
 ├── Discipline Service
 ├── Library Service
 ├── Student Portal Service
 ├── Notification Service
 ├── Media/File Service
 └── Audit Log Service

Data Layer
 ├── PostgreSQL
 ├── Redis
 └── Object/File Storage
```

### What Each Layer Does

Clients:

- public website visitors browse public school information
- students access personal portal features and secure services
- teachers manage instructional content
- librarians manage books, loans, requests, and fines
- discipline staff manage attendance and incident workflows
- admins oversee cross-school operations and role access

Frontend:

- Next.js App Router serves all public pages, protected dashboards, forms, and portal layouts from one codebase

Backend layer:

- Auth & Session Service handles sign-in, session validation, password or OTP workflows, and protected route access
- User & Role Management controls permissions for students, teachers, librarians, discipline staff, and admins
- Public CMS Service manages editable content such as news, homepage content, announcements, and gallery items
- Admissions Service handles online applications, document upload flow, and admissions review data
- Club Registration Service handles secure club sign-up and prevents invalid duplicate submissions
- Teacher Service manages homework, class assignments, syllabus tracking, and study materials
- Discipline Service manages attendance, discipline incidents, escalation notes, and reporting
- Library Service manages catalogue records, borrowing, returns, fines, and requests
- Student Portal Service serves student-facing schedules, assignments, notices, and portal data
- Notification Service sends email, SMS, alerts, reminders, and workflow notifications
- Media/File Service manages uploads, storage references, and signed file access
- Audit Log Service records sensitive actions for security and traceability

Data layer:

- PostgreSQL stores core relational data
- Redis supports cache, rate limiting, session support, and short-lived workflow state
- Object/File Storage stores uploaded documents, images, videos, and other large files

Suggested rollout order:

1. add PostgreSQL and Prisma
2. implement authentication and role-based access control
3. migrate student and staff portals from browser storage to database-backed data
4. connect admissions, clubs, attendance, teacher dashboard, and library flows to Route Handlers or Server Actions
5. move uploaded media and documents to cloud storage
6. add Redis for rate limiting, cache, and session support

## 14. Core Backend Modules

Design the backend in modules. If these are not separated early, the system will become chaotic quickly.

### 14.1 Authentication and Authorization Module

Responsible for:

- login
- logout
- session or token management
- password hashing
- reset password
- access control
- protected routes

Minimum roles:

- `SUPER_ADMIN`
- `ADMIN`
- `TEACHER`
- `DISCIPLINE_MASTER`
- `LIBRARIAN`
- `STUDENT`
- later: `PARENT`

This module must enforce:

- students cannot access staff dashboards
- teachers only manage their own classes and subjects
- librarians only access library resources
- discipline staff only access attendance and incidents
- admins can manage users and platform settings

Security model:

- `bcrypt` or `argon2` for password hashing
- `httpOnly` secure cookies for sessions
- RBAC middleware
- login attempt throttling
- audit logging on sensitive actions

### 14.2 User Management Module

Handles:

- school staff accounts
- student accounts
- role assignment
- activation and deactivation
- profile data

Keep authentication identity separate from school profile data.

Recommended split:

- `users` for login identity
- `student_profiles` for student-specific details
- `staff_profiles` for staff-specific details

### 14.3 Public CMS Module

This powers the public website instead of keeping all content hardcoded forever.

Handles:

- pages
- announcements and news
- gallery
- homepage hero content
- school leadership content
- sports content
- clubs content
- static sections that may need updates later

Recommended CMS-managed content:

- about pages
- mission and vision
- administration profiles
- infrastructure content
- news articles
- gallery albums
- sports results
- club descriptions

### 14.4 Admissions Module

Handles:

- application form submissions
- uploaded documents
- application review status
- applicant communications

Workflow:

1. applicant submits online form
2. system saves submission
3. staff reviews it
4. staff updates status

Statuses:

- `PENDING`
- `UNDER_REVIEW`
- `APPROVED`
- `REJECTED`
- `WAITLISTED`

This should create a real record, not just send email.

### 14.5 Clubs Module

Handles:

- club list
- club detail data
- student club registration
- club membership approval

Workflow:

1. student or public user submits club registration
2. club admin or school admin reviews
3. status changes

Statuses:

- `PENDING`
- `APPROVED`
- `REJECTED`

### 14.6 Teacher Operations Module

Handles:

- homework
- assignments
- study materials
- syllabus tracking

Grading stays excluded because another system owns grading.

Teacher module should support:

- create homework
- assign to class
- attach files
- set due date
- publish and unpublish
- record syllabus progress
- manage learning resources

Important rule:

- a teacher should only act within assigned subjects and assigned classes

### 14.7 Discipline Module

Handles:

- attendance records
- incidents
- disciplinary actions
- follow-up notes

This is sensitive data and needs:

- strict permissions
- full audit trail
- timestamps
- actor tracking

Core discipline objects:

- attendance record
- incident report
- follow-up action
- resolution status

Attendance statuses:

- `PRESENT`
- `ABSENT`
- `LATE`
- `EXCUSED`

Incident statuses:

- `OPEN`
- `UNDER_REVIEW`
- `RESOLVED`
- `ESCALATED`

### 14.8 Library Module

Handles:

- books
- copies
- loans
- fines
- requests

Do not model the library with only one `books` table. One title can have many copies.

Use:

- book metadata
- physical copies
- loan transactions

Core flow:

1. librarian adds books
2. each book may have multiple copies
3. student borrows one copy
4. due date is tracked
5. return is recorded
6. fine is calculated if overdue

### 14.9 Student Portal Module

Handles:

- student login
- personal dashboard data
- assigned homework
- library loan status
- attendance summary
- club participation
- notices and resources

This should stop using `sessionStorage`. That is prototype logic, not a real portal.

Student portal should show:

- profile
- class info
- homework list
- study materials
- attendance summary
- library loans and fines
- announcements

### 14.10 Notification Module

Handles:

- email notifications
- in-app notifications
- later: SMS

Examples:

- application received
- club registration approved
- homework published
- overdue library notice
- attendance alert

Do not hard-wire email sending inside every route. Use a notification service.

### 14.11 Audit Log Module

This is mandatory for sensitive school operations.

Log actions such as:

- login attempts
- password resets
- attendance updates
- discipline record edits
- book issue and return
- account creation and deactivation
- admissions status changes

Each audit record should capture:

- actor user id
- action
- target entity
- target entity id
- before and after summary where needed
- IP address
- timestamp

## 15. Recommended Database Design

Use PostgreSQL.

Why PostgreSQL fits:

- structured relations
- enums
- constraints
- JSON fields where needed
- future reporting

## 16. Core Database Entities

Identity and access:

- `users`
- `roles`
- `user_roles`
- `sessions`
- `password_resets`
- `audit_logs`

Profiles:

- `student_profiles`
- `staff_profiles`
- `classes`
- `subjects`
- `teacher_assignments`

Public CMS:

- `pages`
- `news_posts`
- `gallery_albums`
- `gallery_items`
- `sports`
- `sports_results`
- `sports_rosters`
- `clubs`

Admissions:

- `admission_applications`
- `application_documents`
- `application_status_history`

Clubs:

- `club_registrations`
- `club_memberships`

Teacher module:

- `homeworks`
- `homework_attachments`
- `assignments`
- `study_materials`
- `syllabus_tracks`

Discipline:

- `attendance_records`
- `incident_reports`
- `incident_actions`

Library:

- `books`
- `book_copies`
- `book_loans`
- `book_requests`
- `library_fines`

Notifications:

- `notifications`
- `notification_deliveries`

## 17. Example Relational Model

```text
users
 |- one-to-one -> student_profiles
 |- one-to-one -> staff_profiles
 |- many-to-many -> roles
 `- one-to-many -> audit_logs

staff_profiles
 `- one-to-many -> teacher_assignments

classes
 `- one-to-many -> student_profiles

subjects
 `- one-to-many -> teacher_assignments

teacher_assignments
 |- belongs to -> staff_profiles
 |- belongs to -> classes
 `- belongs to -> subjects

homeworks
 |- belongs to -> teacher
 |- belongs to -> class
 `- belongs to -> subject

attendance_records
 |- belongs to -> student
 |- belongs to -> class
 `- created by -> discipline staff

books
 `- one-to-many -> book_copies

book_copies
 `- one-to-many -> book_loans

book_loans
 |- belongs to -> student
 `- belongs to -> book_copy
```

## 18. API Design

Organize APIs by domain.

Auth:

- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET /api/auth/me`

Users and roles:

- `GET /api/users`
- `POST /api/users`
- `PATCH /api/users/:id`
- `GET /api/roles`

Public CMS:

- `GET /api/pages/:slug`
- `GET /api/news`
- `GET /api/gallery`
- `GET /api/sports`
- `GET /api/clubs`

Admissions:

- `POST /api/admissions/applications`
- `GET /api/admissions/applications`
- `GET /api/admissions/applications/:id`
- `PATCH /api/admissions/applications/:id/status`

Clubs:

- `POST /api/clubs/register`
- `GET /api/clubs/registrations`
- `PATCH /api/clubs/registrations/:id/status`

Teacher:

- `POST /api/teacher/homeworks`
- `GET /api/teacher/homeworks`
- `PATCH /api/teacher/homeworks/:id`
- `POST /api/teacher/materials`
- `POST /api/teacher/syllabus`

Discipline:

- `POST /api/discipline/attendance`
- `GET /api/discipline/attendance`
- `POST /api/discipline/incidents`
- `PATCH /api/discipline/incidents/:id`

Library:

- `POST /api/library/books`
- `POST /api/library/books/:id/copies`
- `POST /api/library/loans`
- `POST /api/library/returns`
- `GET /api/library/fines`

Student:

- `GET /api/student/dashboard`
- `GET /api/student/homeworks`
- `GET /api/student/attendance`
- `GET /api/student/library`

## 19. Access Control Design

Use a centralized access policy layer, not random checks inside pages.

Policy rules:

- admin: full system access
- teacher: own classes and own materials only
- discipline master: attendance and incidents only
- librarian: book circulation only
- student: own records only

Bad design:

- checking role only in frontend

Good design:

- frontend hides UI
- backend enforces permission
- database query scope is restricted too

Example:

- a teacher requesting homework should only receive homework created by that teacher or scoped to assigned classes and subjects

## 20. Storage Design

Use object storage for:

- applicant documents
- homework attachments
- study materials
- gallery images
- videos where needed

Examples:

- AWS S3
- Cloudflare R2
- Supabase Storage
- MinIO for self-hosting

Do not store uploaded files directly in the database.

Store metadata such as:

- file name
- mime type
- size
- storage key or URL
- uploaded by
- created at

## 21. Caching and Performance

Use Redis for:

- session store where needed
- rate limiting
- caching public content
- OTP and reset token temporary storage
- frequently requested dashboard summaries

Good cache candidates:

- news list
- homepage public content
- sports standings if they are not changing constantly
- club listings

Do not over-cache sensitive personalized data.

## 22. Event and Notification Design

Use background jobs for non-blocking work:

- send email after admission application
- send club registration confirmation
- overdue library reminders
- digest notifications

Simple starting point:

- trigger async jobs from the backend
- add BullMQ or another queue later when volume grows

## 23. Security Design

This system handles student and staff data, so security cannot be casual.

Minimum requirements:

- hashed passwords with `argon2` or `bcrypt`
- secure cookies
- CSRF protection where needed
- server-side validation with Zod
- rate limiting on login and forms
- file upload validation
- role-based route protection
- audit logs
- input sanitization
- environment variable protection

Sensitive areas needing stricter controls:

- student login
- discipline records
- admissions documents
- staff account management
- library fines and transactions

## 24. Suggested Backend Folder Structure

If this stays in the same Next.js project:

```text
src/
  app/
    api/
      auth/
      users/
      admissions/
      clubs/
      teacher/
      discipline/
      library/
      student/
      cms/
  server/
    db/
      prisma.ts
    auth/
      auth.ts
      permissions.ts
      session.ts
    services/
      admissions.service.ts
      club.service.ts
      teacher.service.ts
      discipline.service.ts
      library.service.ts
      student.service.ts
      cms.service.ts
      notification.service.ts
      audit.service.ts
    repositories/
      user.repository.ts
      book.repository.ts
      homework.repository.ts
    validators/
      auth.schemas.ts
      admissions.schemas.ts
      library.schemas.ts
    utils/
      api-response.ts
      pagination.ts
      storage.ts
```

This is cleaner than putting business logic inside route files.

## 25. Suggested Request Flow

Example: teacher creates homework

```text
Teacher UI
  -> POST /api/teacher/homeworks
  -> auth middleware validates session
  -> role middleware checks TEACHER
  -> input validator checks payload
  -> teacher service verifies class and subject ownership
  -> homework saved in DB
  -> audit log written
  -> notification created for students
  -> success response returned
```

## 26. Suggested Dashboard Data Flow

Admin dashboard should aggregate:

- total students
- active staff
- pending admissions
- overdue books
- unresolved incidents
- latest announcements

Teacher dashboard should aggregate:

- assigned classes
- active homework
- syllabus progress
- uploaded materials

Discipline dashboard should aggregate:

- today attendance summary
- unresolved incidents
- recent actions

Librarian dashboard should aggregate:

- available books
- borrowed books
- overdue loans
- unpaid fines

Student dashboard should aggregate:

- assigned homework
- attendance summary
- active loans
- notices

Use aggregated queries or materialized summaries where needed.

## 27. Recommended Development Phases

Do not build everything at once.

Phase 1 - Foundation:

- PostgreSQL setup
- Prisma schema
- authentication
- roles and permissions
- user, staff, and student profiles
- audit log

Phase 2 - Public forms and CMS:

- admissions submissions
- contact form
- club registration
- news and gallery CMS

Phase 3 - Internal staff modules:

- teacher homework, materials, and syllabus
- discipline attendance and incidents
- library books, loans, and fines

Phase 4 - Student portal:

- real login
- student dashboard APIs
- homework, attendance, and library views

Phase 5 - Hardening:

- notifications
- caching
- file storage
- rate limiting
- monitoring
- backups

## 28. Best Database Choice for This Project

Direct recommendation:

- use PostgreSQL with Prisma

Why:

- relational data fits this project well
- school systems are relationship-heavy
- stronger schema enforcement
- easier long-term maintenance
- Prisma integrates cleanly with Next.js and TypeScript

This is not a strong fit for a pure NoSQL-first design.

## 29. Honest Assessment of the Current System

Right now:

- `localStorage` teacher data is fake persistence
- `sessionStorage` student access is weak security
- no real auth means dashboards are not real dashboards
- frontend-only forms mean no operational records
- public and internal content are mixed without backend boundaries

So the project is a strong UI prototype, but not yet a real school platform.

## 30. Final Recommended Backend Stack

Use:

- Next.js App Router for frontend and backend
- PostgreSQL for the database
- Prisma for ORM
- Auth.js or custom JWT/session auth
- Zod for validation
- Redis for caching and rate limiting
- S3, R2, or Supabase Storage for files
- BullMQ later if background jobs become necessary
- Vercel plus Neon, Supabase, or another PostgreSQL host for deployment

## 31. Clean Final Backend Architecture Summary

```text
Next.js App Router
 |- Public website pages
 |- Staff dashboards
 |- Student portal
 |- API route handlers
 `- Server actions

Server modules
 |- Auth & RBAC
 |- User/Profile management
 |- Public CMS
 |- Admissions
 |- Clubs
 |- Teacher operations
 |- Discipline
 |- Library
 |- Student portal
 |- Notifications
 `- Audit logs

Infrastructure
 |- PostgreSQL
 |- Prisma
 |- Redis
 `- Object storage
```

## 32. What to Build First

Build in this order:

1. user, auth, and role system
2. student and staff profile schema
3. admissions, contact, and club registration backend
4. teacher homework, materials, and syllabus module
5. discipline attendance and incidents
6. library books and loans
7. student dashboard aggregation
8. audit logging and notifications

That order is practical and avoids architectural churn.

## 33. End-to-End View

From start to end, the project currently works like this:

1. Visitors use the public website to learn about the school.
2. Students and parents explore academics, admissions, clubs, sports, and school information.
3. Internal users access dashboards through role-specific routes.
4. Teachers manage learning materials and class tasks.
5. Discipline staff manage attendance.
6. Librarians manage books and circulation.
7. Students access a separate login and dashboard flow.
8. The system is structured to later connect all of this to a real backend.

This means the project is already a strong full-school website prototype with internal portal foundations, but it still needs backend and security work before it can be treated as a full production school management system.
