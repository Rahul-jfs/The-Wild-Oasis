# The Wild Oasis

The Wild Oasis is an internal **hotel / cabin management dashboard** for a small luxury cabin retreat. Staff use it to sign in, see what is happening today, manage the cabin inventory, and handle the full lifecycle of a guest booking: from **unconfirmed** → **checked-in** → **checked-out**.

It is a single-page React application backed by **Supabase** (PostgreSQL database, authentication and file storage), styled with **styled-components** and visualised with **Recharts**.

---

## Features

### Authentication

- Email and password login through Supabase Auth.
- Protected routes: every page except `/login` requires an authenticated user; unauthenticated visitors are redirected to the login page.
- Account page to update the full name, avatar and password of the logged-in user.
- Staff accounts can be created from the **Users** page (sign-up form).

### Dashboard (`/dashboard`)

- **Date filter** (last 7 / 30 / 90 days) stored in the URL query string.
- **Statistics cards** – bookings, confirmed stays, sales and cabin count for the selected period.
- **Today's activity** – guests arriving (unconfirmed bookings starting today) and departing (checked-in bookings ending today), with a one-click **check-out** button.
- **Sales chart** – area chart of total sales and extras sales per day.
- **Stay duration summary** – pie chart grouping confirmed stays by length (1 night … 21+ nights).
- Chart colours adapt automatically to light and dark mode.

### Bookings (`/bookings`)

- Paginated list of all bookings (page size is 10) with status tags.
- Filter by status (all, unconfirmed, checked-in, checked-out) and sort by start date (recent or earlier first) or total amount (high or low first) – all state lives in the URL.
- Booking detail page (`/bookings/:bookingId`) with guest and cabin information and a delete action.
- Check-in page (`/checkin/:bookingId`) that confirms payment, optionally adds breakfast, and marks the booking as checked-in.

### Cabins (`/cabins`)

- Table of all cabins with image, capacity, price and discount.
- Create, edit and delete cabins through a modal form built with React Hook Form.
- Cabin photos are uploaded to a Supabase Storage bucket (`cabin-images`). If the database insert fails the upload is not performed; if the upload fails the cabin row is rolled back.

### Users (`/users`) and Settings (`/settings`)

- **Users** – create additional staff accounts.
- **Settings** – hotel-wide configuration: minimum and maximum booking length, maximum guests per booking and breakfast price. Changes are stored in the `settings` table.

### General UX

- Light and dark theme, remembered in `localStorage` and defaulting to the operating system preference.
- Responsive grid layouts, toast notifications for success and error messages.
- Global error boundary with a "Try again" screen.
- Optional React Query Devtools in development.
- A sample-data `Uploader` component (in `src/data/`) can seed the database with demo cabins, guests and bookings.

---

## Technology Stack

| Area                    | Technology                                                                                             | Purpose                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| UI library              | **React 19** (`react`, `react-dom`)                                                                    | Component-based user interface                                                 |
| Build tool / dev server | **Vite 8** with `@vitejs/plugin-react`                                                                 | Fast dev server with HMR and production bundling                               |
| Language                | **JavaScript (JSX)**, ES modules                                                                       | Application code                                                               |
| Routing                 | **React Router DOM 7**                                                                                 | Client-side routing, nested layouts, URL-based filters, pagination and sorting |
| Server state            | **TanStack React Query 5** (+ Devtools)                                                                | Fetching, caching, invalidating and mutating server data                       |
| Backend-as-a-Service    | **Supabase** (`@supabase/supabase-js` 2)                                                               | PostgreSQL database, row-level security, Auth and Storage buckets              |
| Styling                 | **styled-components 6** with global CSS custom properties                                              | Component-scoped styles, theme tokens for light/dark mode                      |
| Global CSS              | `GlobalStyles` (`createGlobalStyle`)                                                                   | CSS variables, base typography and resets                                      |
| Forms                   | **React Hook Form 7**                                                                                  | Login, sign-up, cabin, settings and account forms                              |
| Charts                  | **Recharts 3**                                                                                         | Area chart (sales) and pie chart (stay durations)                              |
| Dates                   | **date-fns 4**                                                                                         | Date ranges, day comparisons and relative formatting                           |
| Notifications           | **react-hot-toast 2**                                                                                  | Success and error toasts                                                       |
| Error handling          | **react-error-boundary 6**                                                                             | Catches rendering errors and shows a fallback screen                           |
| Icons                   | **react-icons 5**                                                                                      | Icon set used across buttons, sidebar and menus                                |
| Fonts                   | **Google Fonts** – Poppins and Sono                                                                    | Typography (loaded in `index.html` and `src/styles/index.css`)                 |
| Linting                 | **ESLint 10** with `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals` | Code quality checks                                                            |
| Runtime / tooling       | **Node.js** (npm)                                                                                      | Package management and scripts                                                 |

### Notable libraries in use

- `react-dom/createPortal` is used for modals and dropdown menus so they render above the rest of the page.
- `useSearchParams` from React Router keeps filters, sorting and pagination shareable through the URL.
- A small custom hook, `useLocalStorageState`, persists the dark-mode preference.

---

## Architecture

```
src/
├── main.jsx                 # React entry point, global error boundary
├── App.jsx                  # Providers (dark mode, React Query, toasts) and route table
├── context/
│   └── DarkModeContext.jsx  # Light/dark theme state
├── styles/
│   ├── GlobalStyles.js      # Theme tokens (CSS variables) and base styles
│   └── index.css            # Additional global CSS and font imports
├── services/                # Data access layer – all Supabase calls live here
│   ├── supabase.js          # Supabase client
│   ├── apiAuth.js           # Sign-up, login, logout, current user, profile updates
│   ├── apiBookings.js       # Bookings queries, updates and deletes
│   ├── apiCabins.js         # Cabin CRUD and image upload
│   └── apiSettings.js       # Hotel settings
├── features/                # Feature modules: hooks + components per domain
│   ├── authentication/      # Login, signup, logout, user hooks, account forms
│   ├── bookings/            # Booking table, rows, detail and delete hooks
│   ├── cabins/              # Cabin table, create/edit form, cabin hooks
│   ├── check-in-out/        # Check-in, check-out and today's activity
│   ├── dashboard/           # Stats, charts and date filter
│   └── settings/            # Settings form and hooks
├── pages/                   # Route-level components (Dashboard, Bookings, Cabins …)
├── ui/                      # Reusable presentational components
│   ├── Button, Input, Form, FormRow, Select, Textarea, FileInput …
│   ├── Table, Menus, Modal, ConfirmDelete, Pagination, Filter, SortBy …
│   ├── AppLayout, Sidebar, Header, MainNav, ProtectedRoute …
│   └── Spinner, Empty, Tag, Heading, Logo, ErrorFallback …
├── hooks/                   # Generic hooks (useLocalStorageState, useOutsideClick, useMoveBack)
├── utils/                   # constants.js (PAGE_SIZE) and helpers.js (date and currency helpers)
└── data/                    # Sample data and the Uploader used to seed the database
```

**Data flow:** a page or feature hook calls a React Query hook (for example `useCabins`), which calls a function in `services/`. That function talks to Supabase. Mutations (create, update, delete) invalidate the related query keys so the UI refreshes automatically.

**Routing (`App.jsx`):**

| Path                   | Page                      |
| ---------------------- | ------------------------- |
| `/`                    | redirects to `/dashboard` |
| `/dashboard`           | Dashboard                 |
| `/bookings`            | Bookings list             |
| `/bookings/:bookingId` | Single booking            |
| `/checkin/:bookingId`  | Check-in                  |
| `/cabins`              | Cabins                    |
| `/users`               | Create staff users        |
| `/settings`            | Hotel settings            |
| `/account`             | Current user's account    |
| `/login`               | Login                     |
| `*`                    | Page not found            |

### Database model (Supabase / PostgreSQL)

| Table / bucket         | Contents                                                                                                                                                                                                                                 |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bookings`             | `startDate`, `endDate`, `numNights`, `numGuests`, `status` (`unconfirmed`, `checked-in`, `checked-out`), `hasBreakfast`, `observations`, `cabinPrice`, `extrasPrice`, `totalPrice`, `isPaid`, plus foreign keys to `cabins` and `guests` |
| `cabins`               | `name`, `maxCapacity`, `regularPrice`, `discount`, `image`                                                                                                                                                                               |
| `guests`               | `fullName`, `email`, `nationality`, `countryFlag`, `nationalID` (sample data only; avoid storing real national IDs)                                                                                                                      |
| `settings`             | `minBookingLength`, `maxBookingLength`, `maxGuestsPerBooking`, `breakfastPrice`                                                                                                                                                          |
| Storage `cabin-images` | Cabin photos                                                                                                                                                                                                                             |
| Storage `avatars`      | User avatars                                                                                                                                                                                                                             |
| Supabase Auth          | Staff users (email/password) and their metadata (`fullName`, `avatar`)                                                                                                                                                                   |

---

## Getting Started

### Prerequisites

- **Node.js** (a current LTS release) and npm.
- A **Supabase** project with the tables, storage buckets and auth configuration described above.

### Installation

```powershell
npm install
```

### Running the app

```powershell
npm run dev        # start the Vite dev server (http://localhost:5173)
```

### Other scripts

```powershell
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npm run lint       # run ESLint across the project
```

### Seeding demo data (optional)

The `Uploader` component in `src/data/Uploader.jsx` contains **Upload ALL** and **Upload bookings ONLY** buttons that replace the database contents with the sample data in `src/data/`. Only use this against a development database, because it deletes existing bookings, guests and cabins.

---

## Configuration notes

- The Supabase URL and publishable key are currently defined in `src/services/supabase.js`. For a real deployment, move them to environment variables (for example `VITE_SUPABASE_URL` and `VITE_SUPABASE_KEY` in a local `.env` file read through `import.meta.env`) and keep environment files out of version control.
- Row-level security policies in Supabase must allow authenticated staff to read and modify the tables used by the app.

---

## Project status

This is a learning / portfolio-style project that follows a course-style structure. Some files carry a `-v1` suffix (for example `CabinTable-v1.jsx`, `CreateCabinForm-v1.jsx`, `Modal-v1.jsx`); these are earlier iterations kept for reference and are not used by the current routes.

Recent work on the project includes computed booking and stay statistics, line and pie charts on the dashboard, and an error boundary with bug fixes.
