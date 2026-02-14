

# 🧠 TLDRify

**TLDRify** is a focused AI-powered web app that fixes English grammar and generates concise summaries in seconds.

Built with a clean full-stack architecture using **Next.js, Groq, Prisma, PostgreSQL, and Better Auth**.



---

##  Features

*  Grammar correction (meaning preserved)
*  3–5 bullet point summarization
*  Real-time streaming output
*  Email + Google authentication
*  History saving for logged-in users
*  Guest usage limit with signup gating
*  Dark mode support
*  Responsive UI

---

## 🏗 Tech Stack

### Frontend

* Next.js (App Router)
* React
* Tailwind CSS
* shadcn/ui

### Backend

* Next.js Route Handlers
* Vercel AI SDK (`streamText`)
* Groq LLM (`openai/gpt-oss-20b`)

### Auth

* Better Auth
* Session-based authentication

### Database

* PostgreSQL (Supabase)
* Prisma ORM

---



## 🔒 Usage Gating

* Guest users: limited free usage (client-side localStorage)
* Logged-in users: unlimited usage
* History stored only for authenticated users

---

## 🛠 Environment Variables

```
DATABASE_URL=
BETTER_AUTH_URL=
NEXT_PUBLIC_BETTER_AUTH_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

## 🧪 Local Development

```bash
pnpm install
pnpm dev
```

---

## 🏁 Deployment

Deployed on **Vercel** with:

```bash
pnpm build
```

Make sure production environment variables are set correctly.


