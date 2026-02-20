# Lab 6 — React Router (Student Portal)

## Routes
- `/` Home (index route)
- `/courses` Courses list
- `/courses/:id` Course detail (dynamic route + loader + errorElement)
- `/about` About
- any other path → 404 NotFound

## Hooks used
- `useParams()` — reads `:id` from `/courses/:id`
- `useLoaderData()` — reads the `loader` result for course data
- `useSearchParams()` — reads/sets query string like `/courses?sort=asc|desc`

## How to run
```bash
npm install
npm run dev
```
Then open the URL shown in the terminal (usually http://localhost:5173).
