# KALAA JADU Website — Deployment Guide

This guide provides step-by-step instructions to deploy the KALAA JADU website to any hosting provider.

---

## Architecture Overview
This application is built with:
- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS.
- **Backend**: Node.js + Express (located in `server/` and `server.ts`).
- **Database**: File-based persistent JSON store (`data/kalaajadu.json`) with automatic fallback to browser `localStorage` if running on static hosting.

Depending on your hosting provider, you can deploy it in **two ways**:
1. **Method 1: Full-Stack Node.js Deployment (Recommended)** — All backend APIs, admin panel, consultation requests, order tracking, and database synchronization operate with full persistence.
2. **Method 2: Static Web Hosting (cPanel / Apache / Hostinger / GoDaddy / FTP)** — Upload pre-built frontend files directly to your `public_html` directory.

---

## Method 1: Node.js Hosting / VPS (Render, Railway, Hostinger VPS, cPanel Node.js)

### Recommended Platforms:
- **Render.com** (Web Service)
- **Railway.app**
- **Ubuntu VPS** (DigitalOcean, Hostinger VPS, Linode, AWS EC2)
- **cPanel with Node.js Selector**

### Step-by-Step Instructions:

#### 1. Upload or Clone the Repository
Upload all project files or connect your GitHub repository to your hosting service.

#### 2. Configure Environment Variables
Set the following environment variables in your hosting dashboard or in a `.env` file:
```env
NODE_ENV=production
PORT=3000
ADMIN_INITIAL_ID=Bisu
ADMIN_INITIAL_PASSWORD=Bisu
```
*(You can customize the initial Admin ID and Password).*

#### 3. Build & Start Commands
- **Install Command**:
  ```bash
  npm install
  ```
- **Build Command**:
  ```bash
  npm run build
  ```
- **Start Command**:
  ```bash
  npm start
  ```
  *(This executes `tsx server.ts`, which serves both the `/api` endpoints and the compiled frontend).*

#### 4. If Using an Ubuntu / Linux VPS with PM2 & Nginx:
```bash
# 1. Install dependencies & build
npm install
npm run build

# 2. Start process with PM2 (daemon manager)
npm install -g pm2
pm2 start npm --name "kalaajadu" -- start
pm2 save
pm2 startup
```

**Sample Nginx Configuration (`/etc/nginx/sites-available/kalaajadu`):**
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Method 2: Static Hosting (cPanel / Hostinger Shared Hosting / GoDaddy)

If your hosting plan only supports traditional static files (HTML, CSS, JS) without Node.js:

### Step-by-Step Instructions:

#### 1. Build the Production Bundle
On your local computer or development environment, run:
```bash
npm run build
```
This generates the optimized production files inside the **`dist/`** directory.

#### 2. What's Inside `dist/`:
- `index.html` — Main website entry point
- `assets/` — Bundled JavaScript, CSS, and optimized images
- `.htaccess` — Configured for Apache/cPanel so page reloads on sub-pages (e.g. `/guru-dakshina`, `/track`, `/admin`) do not return 404 errors.
- `_redirects` — Fallback rules for Netlify / Cloudflare Pages.

#### 3. Upload to Hosting
1. Open your hosting **cPanel File Manager** or connect via **FTP (FileZilla)**.
2. Navigate to your website's root folder (usually `public_html/` or `www/`).
3. Upload **all contents from inside the `dist/` folder** directly into `public_html/`.
4. Ensure `.htaccess` is uploaded (enable "Show Hidden Files" in cPanel File Manager settings if you cannot see `.htaccess`).

*(Note: In static hosting mode, the frontend automatically falls back to browser localStorage for consultations, orders, and offline storage).*

---

## Method 3: One-Click Deploy on Vercel or Netlify

### Vercel:
1. Import your GitHub repository into Vercel.
2. Build Settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Click **Deploy**.

### Netlify:
1. Import your GitHub repository into Netlify.
2. Build Command: `npm run build`
3. Publish Directory: `dist`
4. The included `public/_redirects` file automatically handles client-side routing.

---

## Initial Admin Credentials
- **Admin Login URL**: `https://yourdomain.com/admin`
- **Default Admin ID**: `Bisu`
- **Default Password**: `Bisu`
*(You can update your credentials anytime inside the Admin Dashboard under the Security tab).*

---

## Payment Modes Configured
The application is pre-configured exclusively for Indian payment gateways:
- **Cash** (নগদ টাকা / Hand-to-Hand)
- **PhonePe** (ফোন পে)
- **Google Pay** (গুগল পে)
- **Paytm** (পেটিএম)
- **Another UPI** (অন্যান্য ইউপিআই / BHIM)
- **Official QR Code & UPI IDs** can be managed anytime via the Admin Dashboard.
