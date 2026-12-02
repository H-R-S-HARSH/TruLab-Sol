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

## Build for Production

```bash
# Frontend
cd frontend && npm run build

# Backend
cd backend && mvn package
```
