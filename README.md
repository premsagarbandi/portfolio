# Prem Sagar — Editable Portfolio

React (Vite) frontend on **GitHub Pages** + Spring Boot / MySQL API on a Java host.
After logging in as admin, every text, tag, list item, link and the profile photo is editable in the page; **Save** writes it to MySQL.

```
portfolio/            React app  → GitHub Pages
└─ backend/           Spring Boot + MySQL + JWT admin login → Render / Railway / Fly.io
```

## 1. Run locally
```bash
# backend (needs MySQL running locally)
cd backend
export ADMIN_PASSWORD='choose-a-strong-one'
export JWT_SECRET='at-least-32-random-characters-long-xxxxxxxx'
export DB_PASSWORD='your-mysql-root-password'
mvn spring-boot:run            # http://localhost:8080

# frontend (new terminal, repo root)
cp .env.example .env.local
npm install && npm run dev     # http://localhost:5173/portfolio/
```
Click **Admin** in the footer → log in → toggle **Edit mode** → click any text → **Save**.

## 2. Deploy the backend (Pages cannot run Java)
1. Create a MySQL database (Aiven free MySQL, Railway MySQL, PlanetScale-compatible, etc.).
2. Create a Web Service from this repo on Render (Docker, **root directory = `backend`**) and set env vars:
   `DB_URL` (`jdbc:mysql://HOST:PORT/DB?sslMode=REQUIRED`), `DB_USER`, `DB_PASSWORD`,
   `ADMIN_PASSWORD`, `JWT_SECRET` (32+ chars), `ALLOWED_ORIGINS=https://premsagarbandi.github.io`
3. Note the service URL, e.g. `https://portfolio-api.onrender.com`.

## 3. Deploy the frontend to GitHub Pages
1. Push this folder to `github.com/premsagarbandi/portfolio` (branch `main`).
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Repo → Settings → Secrets and variables → Actions → **Variables** → add `VITE_API_URL` = your backend URL.
4. Push (or run the workflow). Site: https://premsagarbandi.github.io/portfolio/

## Notes
- If the API is asleep/offline the site still shows the built-in content; only editing needs the API.
- Free hosts sleep when idle: the first login/save can take ~30–60 s.
- Never commit passwords; they live only in the host's environment variables.
