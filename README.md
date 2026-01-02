# ByteCrunch — Company Landing (Week 9 Project)

Professional, multi-page static landing site built with Next.js (App Router), TypeScript, and Tailwind CSS. This is a ByteCrunch mirror inspired by BitsCrunch (branding changed to ByteCrunch). The site includes Home, About, Services, and Contact pages with a shared layout, responsive design, and a simple client-side contact form.

---

## What I built ✅

## What I built ✅

- Home page with hero, features, CTA, and leadership.
- About page describing company story and values.
- Services page outlining offerings.
- Contact page with a simple, accessible form and in-page notification after submitting (simulated client-side behavior).
- Root `layout.tsx` with shared header and footer.
- Tailwind CSS for styling; components and a simple design system included under `src/components`.

## Tech stack 🔧

- Next.js (App Router) + TypeScript
- Tailwind CSS
- React Hook Form for form handling
- Lucide icons (already included)

## Getting started — local development

1. Install dependencies:

```bash
npm install
```

2. Run dev server:

```bash
npm run dev
# open http://localhost:3000
```

3. Build for production:

```bash
npm run build
npm start
```

## Optional: Setup ShadCN UI (if you want to use official components)

If you want to integrate the official ShadCN UI library and scaffolding, you can install and initialize it:

```bash
npx shadcn-ui@latest init
# follow prompts to install components
```

You may also want to add any component variants into `src/components/ui/`.

## Deployment to Vercel 🚀

1. Create a GitHub repository for this project and push your code:

```bash
git init
git add .
git commit -m "Initial ByteCrunch site"
# create repo on GitHub and add origin
git push -u origin main
```

2. Import the repository at https://vercel.com/import and select the repository. Vercel will detect Next.js automatically. Use the default build settings (`npm run build`) and confirm.

3. Set environment variables in the Vercel dashboard (Project Settings → Environment Variables) if you plan to enable email or database persistence:
- `SENDGRID_API_KEY` (Production/Preview) — optional
- `CONTACT_EMAIL` — email to receive contact messages (default: hello@bytecrunch.com)
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` — optional, for storing messages in Supabase

4. Deploy. When deployment completes, Vercel will provide a live URL you can share.

Optional: Deploy directly from the command line with the Vercel CLI:

```bash
npx vercel login
npx vercel --prod
```

Notes:
- Use `.env.example` as a reference for local environment variables; create a `.env.local` for development secrets.
- Add any required SendGrid or Supabase credentials to the Vercel project before deploying to ensure server-side APIs work.

## Notes & Next steps

- The contact form now posts to a serverless API (`/api/contact`) which supports optional integrations:
  - SendGrid: set `SENDGRID_API_KEY` and `CONTACT_EMAIL` to email messages.
  - Supabase: set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to store messages in a `messages` table.
- Leadership avatars now use generated cartoon avatars (DiceBear Avataaars) seeded by each team member's name. You can provide your own images by passing a `src` to the `Avatar` component.

### Supabase table example
Run this SQL in your Supabase project to create the `messages` table:

```sql
create table messages (
  id uuid default gen_random_uuid() primary key,
  name text,
  email text,
  message text,
  created_at timestamptz default now()
);
```

### Environment variables
Add the following variables to your Vercel or local environment when you want email or DB persistence:

- SENDGRID_API_KEY — SendGrid API key to send email notifications
- CONTACT_EMAIL — Email address to receive contact messages (default: hello@bytecrunch.com)
- SUPABASE_URL — Your Supabase project URL
- SUPABASE_SERVICE_ROLE_KEY — Supabase service role key (kept secret)

- To test locally, create a `.env.local` file and add the variables above.

---

If you'd like, I can also add automatic tests, wire the site to a production Supabase instance, or configure SendGrid templates and logging.
