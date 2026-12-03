# TruLab Solutions

Professional laboratory equipment website built with **React** (frontend) and **Java Spring Boot** (backend).

## Project Structure

```
TruLab solutions - new/
├── frontend/          React + Vite application
├── backend/           Spring Boot REST API
└── README.md
```

## Features

- Sticky header with contact bar, logo, search, and navigation
- Mega-menu dropdowns for General Lab, Analytical, Consumables, and Brands
- Product pages listing authorized brand suppliers
- Brand pages with full product portfolios
- Live search (instruments + brands) with initials matching
- Partner logo carousel (easily extensible)
- Enquiry form with Java backend validation
- Professional typography (Instrument Serif + DM Sans)

## Getting Started

### Prerequisites

- Node.js 18+
- Java 17+
- Maven 3.8+

### Backend (Java)

```bash
cd backend
mvn spring-boot:run
```

API runs at `http://localhost:8080`

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Site runs at `http://localhost:5173` (proxies `/api` to backend)

## Customization

### Add Partner Logos

1. Place images in `frontend/public/partners/`
2. Add entries to `partnerLogos` in `frontend/src/data/siteData.js`:

```js
{ name: 'New Partner', image: '/partners/new-partner.svg' },
```

### Update Contact Info

Edit `siteConfig` in `frontend/src/data/siteData.js`

### Add Products / Brands

Update `frontend/src/data/siteData.js` and mirror changes in `backend/.../SiteDataService.java`

## Why localhost works and GitHub does not

`npm run dev` starts Vite. Vite compiles the React files and serves them at `http://localhost:5173`. That server exists only on your computer.

GitHub stores the source code. It does not run Vite. If GitHub Pages (or Netlify) is pointed at the repo root or the `frontend` folder, the browser receives raw `.jsx` files and cannot run them, so the site stays blank.

The live site must use the **built** folder `frontend/dist`, which `npm run build` creates. GitHub is the place you push code. Netlify builds that code. Cloud Run runs the Java API.

Pages, menus, search, and product lists live in `frontend/src/data/siteData.js`, so they work on Netlify without the backend. Only the Enquiry form calls Cloud Run.

## Host the frontend on Netlify

1. Push this repo to GitHub, including `netlify.toml`.
2. In Netlify: **Add new site → Import an existing project → GitHub**, and pick this repo.
3. Netlify should read `netlify.toml` automatically:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist` (shown as `dist` because the base is `frontend`)
4. Deploy the backend first (next section) and copy its URL.
5. In Netlify: **Site configuration → Environment variables**, add:

   `VITE_API_URL` = `https://YOUR-CLOUD-RUN-URL`

   No slash at the end. Vite reads this only at build time, so after saving it, trigger **Deploys → Trigger deploy → Clear cache and deploy site**.

6. Open the Netlify URL. Test `/about` and `/enquiry` by refreshing those pages. The redirect in `netlify.toml` is what keeps those routes working.

## Host the backend on Google Cloud Run

From a terminal where `gcloud` is installed and you are logged in:

```bash
cd backend
gcloud run deploy trulab-api --source . --region asia-south1 --allow-unauthenticated --port 8080
```

Cloud Run builds `backend/Dockerfile` and gives you a URL like `https://trulab-api-xxxxx.asia-south1.run.app`. Put that URL in Netlify as `VITE_API_URL`, then redeploy the frontend.

`https://*.netlify.app` is already allowed to call the API. For a custom domain, set this Cloud Run environment variable (comma-separated, no spaces required):

`CORS_ORIGINS` = `https://your-site.netlify.app,https://www.yourdomain.com`

## Build locally

```bash
cd frontend && npm run build
cd backend && mvn package
```
