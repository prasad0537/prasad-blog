# Prasad.dev

Modern full-stack personal tech blog and developer portfolio for Prasad Munde.

## Stack

- Frontend: Next.js, React, Tailwind CSS, Framer Motion, Markdown
- Backend: Node.js, Express, MongoDB, Mongoose, JWT auth
- Features: portfolio sections, blog search/categories, markdown posts, admin publishing, comments, likes, newsletter, contact form API, SEO sitemap and robots

## Folder Structure

```text
.
├── frontend
│   ├── app
│   ├── components
│   ├── content/posts
│   ├── lib
│   └── public
├── backend
│   ├── src/config
│   ├── src/middleware
│   ├── src/models
│   ├── src/routes
│   └── src/utils
└── package.json
```

## Environment Variables

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/prasad_dev_blog
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
```

## Installation

```bash
npm install
npm run install:all
npm run dev
```

Frontend runs on `http://localhost:3000`.
Backend runs on `http://localhost:5000`.

## Admin Dashboard

Open `http://localhost:3000/admin`, log in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then publish markdown blog posts to MongoDB.

## API Overview

- `POST /api/auth/login`
- `GET /api/posts`
- `GET /api/posts/:slug`
- `POST /api/posts`
- `PUT /api/posts/:slug`
- `DELETE /api/posts/:slug`
- `POST /api/posts/:slug/like`
- `POST /api/posts/:slug/comments`
- `POST /api/contact`
- `POST /api/newsletter`

## Deployment

For a free deployment path, use [DEPLOYMENT_FREE.md](DEPLOYMENT_FREE.md).

### Frontend

Deploy `frontend` to Vercel or Netlify.

Set:

```env
NEXT_PUBLIC_API_URL=https://your-api-domain.com/api
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### Backend

Deploy `backend` to Render, Railway, Fly.io, or a VPS.

Set production environment variables:

```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-production-secret
CLIENT_URL=https://your-domain.com
ADMIN_EMAIL=your-admin-email
ADMIN_PASSWORD=your-admin-password
```

Use MongoDB Atlas for the database.

## Production Notes

- Replace `frontend/public/resume.pdf` with the final resume.
- Update social links in `frontend/lib/data.js`.
- Add a real OpenGraph image before launch.
- Use a strong `JWT_SECRET` and a unique admin password.
- Keep admin routes protected and avoid exposing private credentials.
