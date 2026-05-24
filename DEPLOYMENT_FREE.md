# Free Deployment Guide

This project is split into three free-hosted parts:

- Frontend: Vercel Hobby plan
- Backend API: Render free web service
- Database: MongoDB Atlas M0 free cluster

## 1. Push Code To GitHub

```bash
git init
git add .
git commit -m "Initial Prasad portfolio blog"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/prasad-blog.git
git push -u origin main
```

## 2. Create MongoDB Atlas Free Database

1. Create a MongoDB Atlas account.
2. Create an `M0` free cluster.
3. Create a database user.
4. In Network Access, allow access from anywhere for Render:

```text
0.0.0.0/0
```

5. Copy your connection string. It should look like:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/prasad_dev_blog
```

Use this as `MONGODB_URI` in Render.

## 3. Deploy Backend On Render

1. Go to Render.
2. Create a new Web Service from your GitHub repo.
3. Use these settings:

```text
Root Directory: backend
Build Command: npm install
Start Command: npm start
Plan: Free
Health Check Path: /api/health
```

4. Add environment variables:

```env
NODE_ENV=production
PORT=10000
CLIENT_URL=https://your-vercel-site.vercel.app
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/prasad_dev_blog
JWT_SECRET=make-this-a-long-random-secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=your-email@example.com
ADMIN_PASSWORD=your-strong-password
```

5. After deploy, open:

```text
https://your-render-api.onrender.com/api/health
```

You should see:

```json
{"ok":true,"service":"prasad-dev-api"}
```

## 4. Deploy Frontend On Vercel

1. Go to Vercel.
2. Import the same GitHub repo.
3. Use these settings:

```text
Framework Preset: Next.js
Root Directory: frontend
Build Command: npm run build
Output Directory: .next
```

4. Add environment variables:

```env
NEXT_PUBLIC_API_URL=https://your-render-api.onrender.com/api
NEXT_PUBLIC_SITE_URL=https://your-vercel-site.vercel.app
```

5. Deploy.

## 5. Update Render CORS

After Vercel gives you the final frontend URL, update Render:

```env
CLIENT_URL=https://your-vercel-site.vercel.app
```

Redeploy the backend after changing it.

## 6. Test After Deployment

Test these:

- Home page opens on Vercel.
- Contact form says `Message sent. Thank you!`
- Newsletter form says `Subscribed to the newsletter.`
- Backend health URL returns OK.
- Admin dashboard opens at `/admin`.

## Important Notes

- Render free services can sleep after inactivity, so the first contact form request may take a few seconds.
- Local JSON storage is only for development. In production, use MongoDB Atlas so messages are not lost.
- Replace `frontend/public/resume.pdf` with your real resume before sharing the site with recruiters.
