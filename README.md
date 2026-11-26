# MESOVERSE

MESOVERSE is a personal creative website for Nmesoma ? a space for AI content creation, WordPress design, web development, projects, and a visual journal.

## Tech stack

- **React + Vite** ? frontend app and build tooling
- **React Router** ? page routing
- **Supabase** ? authentication, database, and media storage for the private admin dashboard
- **Formspree** ? contact form delivery
- **Netlify** ? deployment target

## Local setup

1. Install dependencies:
   ```powershell
   npm.cmd install
   ```
2. Copy environment variables:
   ```powershell
   Copy-Item .env.example .env
   ```
3. Fill in `.env` values (see below).
4. Start the dev server:
   ```powershell
   npm.cmd run dev
   ```
5. Build for production:
   ```powershell
   npm.cmd run build
   ```

## Environment variables

Create a `.env` file (do not commit it):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/mzeroava
VITE_SITE_URL=http://localhost:5173
```

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are **public browser** Supabase values. Never put a Supabase service-role key in frontend code.
- `VITE_FORMSPREE_ENDPOINT` is your Formspree form endpoint.

## Supabase setup (required for admin dashboard)

The admin dashboard at `/admin` uses real Supabase Auth, database tables, and Storage.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql).
   - If you already ran an older schema version, also run [`supabase/rls-fix.sql`](./supabase/rls-fix.sql).
3. In **Storage**, create a public bucket named `media` (the schema also includes storage policy SQL).
4. In **Authentication > Users**, create your admin user.
5. In **Table Editor > profiles**, add a row for that user:
   - `id`: the auth user's UUID
   - `email`: your admin email
   - `role`: `admin`
6. Put your Supabase URL and anon key in `.env`.
7. Restart the dev server.

## Admin dashboard

- Login: `/admin/login`
- Dashboard: `/admin`
- Manage: journal posts, projects, about/profile, journey milestones, currently building items, site/social settings, and image uploads.
- Image uploads go to the Supabase `media` bucket. You can also paste image paths/URLs.

## Contact form

The contact form uses Formspree. The configured endpoint is set by `VITE_FORMSPREE_ENDPOINT`. Test by submitting a message on `/contact` and checking your Formspree dashboard.

## Deploy to Netlify

1. Push this project to GitHub.
2. In Netlify, **Add new site > Import an existing project**.
3. Select the GitHub repo.
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variables in Netlify (**Site configuration > Environment variables**):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_FORMSPREE_ENDPOINT`
   - `VITE_SITE_URL` (your Netlify URL)
6. Deploy. `netlify.toml` includes SPA redirects.

## Updating content after deployment

- **Code/design changes:** edit in VS Code, push to GitHub, Netlify redeploys.
- **Normal content updates:** sign in to `/admin` and publish changes. Content is stored in Supabase and appears on the live site after refresh.

## Important notes

- Do not commit `.env` or secret keys.
- Supabase service-role keys must never be used in browser code.
- Public image placeholders live in `public/images/`.
