# Geetam Traders - Hostinger Server Deployment Guide

Complete step-by-step instructions to deploy the **Geetam Traders** Angular Frontend, Node.js/Express REST API, and MySQL Database on **Hostinger Hosting** (hPanel / Shared Hosting / VPS).

---

## 1. Database Setup on Hostinger (MySQL)

1. Log into your **Hostinger Control Panel (hPanel)**.
2. Go to **Databases** -> **MySQL Databases**.
3. Create a new database and database user:
   - **Database Name**: `u123456789_geetam_traders` *(Hostinger adds a prefix)*
   - **Username**: `u123456789_admin`
   - **Password**: *(Create a strong password and save it)*
4. Click **phpMyAdmin** next to your newly created database.
5. In phpMyAdmin, click the **Import** tab.
6. Click **Choose File**, select `database/geetam_traders.sql` from your project folder, and click **Import / Go**.

---

## 2. Backend REST API Deployment

### Option A: Hostinger VPS / Node.js Application Manager (Recommended)

1. Upload the `server/` directory, `package.json`, and `package-lock.json` to your server.
2. Create a `.env` file inside the `server/` directory on Hostinger:

```env
PORT=5000
DB_HOST=localhost
DB_USER=u123456789_admin
DB_PASS=YourStrongPassword123!
DB_NAME=u123456789_geetam_traders
JWT_SECRET=geetam_traders_production_secret_2026
```

3. Open terminal/SSH or Hostinger Node.js app runner and execute:
```bash
npm install --production
node server/seed.js   # Seeds initial admin & catalog data
```

4. Keep the server running continuously using **PM2**:
```bash
npm install -g pm2
pm2 start server/server.js --name "geetam-api"
pm2 save
```

---

## 3. Production Frontend Build & Upload

1. On your local computer, open `src/environments/environment.ts` and set your live API URL:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://yourdomain.com/api', // or your backend API domain
  baseUrl: 'https://yourdomain.com'
};
```

2. Run the Angular production build:
```bash
npm run build
```

3. This generates your compiled frontend bundle inside `dist/geetam-traders/browser/`.

4. Open Hostinger **File Manager** -> Go to `public_html/`.
5. Upload all files from `dist/geetam-traders/browser/` into `public_html/`.

---

## 4. Angular Router `.htaccess` Configuration (Crucial for 404 Prevention)

To ensure Angular client-side routes like `/products`, `/dealers`, `/admin/login` don't return 404 errors when refreshed:

1. Create a file named `.htaccess` inside `public_html/` on Hostinger.
2. Paste the following configuration:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Forward API requests to Node.js backend if using proxy
  # RewriteRule ^api/(.*)$ http://127.0.0.1:5000/api/$1 [P,L]

  # Redirect all Angular routes to index.html
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## 5. Verification Checklist

- [ ] Open `https://yourdomain.com` -> Verify Homepage, Products, Dealers, and Quote Requests load smoothly.
- [ ] Open `https://yourdomain.com/admin/login` -> Log in using:
  - **Email**: `admin@geetamtraders.com`
  - **Password**: `Admin@123`
- [ ] Test adding a new product in the Admin Panel -> Verify it appears live on the website!
