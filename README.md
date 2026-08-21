# Geetam Traders - Government Supplier, Distributor, Dealer & Trading Platform

Production-ready, data-driven website and dynamic administrative control panel built for **Geetam Traders** — an ISO 9001:2015, MSME, and GeM accredited government supplier, master distributor, dealer, and trading company.

---

## Tech Stack Overview

- **Frontend**: Angular (v22), TypeScript, HTML5, SCSS/CSS, Bootstrap 5, Bootstrap Icons, Angular Reactive Forms, Angular Router with Route Guards, HttpClient with JWT Interceptor.
- **Backend REST API**: Node.js, Express.js, JWT authentication, Bcrypt password security, Multer file upload engine, CORS.
- **Database**: MySQL schema (`database/geetam_traders.sql`) with dual-driver support & automatic file-backed SQLite fallback for instant zero-config testing.
- **Design Theme**: Professional Corporate (Dark Navy `#0b2545`, Amber Gold `#d97706`, Slate `#134074`, Light `#f8fafc`).

---

## Key Features & Modules

### 1. 18 Public Website Pages
1. **Homepage** (`/`): Sticky corporate header, Hero banner, Core Business Capabilities, Dynamic Featured Products, Why Choose Us, Accreditations (MSME/ISO/GeM), Dealer Network preview, Sector Applications, and Global Quote Request Modal.
2. **About Us** (`/about`): Company history (est. 2011), 15+ years experience, quality policies, mission & vision.
3. **Products Catalog** (`/products`): Live keyword search, category dropdown filter, pagination, status badges, view details & instant quote modal.
4. **Product Details** (`/products/:slug`): Multi-image carousel/thumbnails, specifications tab, key features tab, full narrative description, related category products, dynamic SEO titles.
5. **Product Categories** (`/product-categories`): Division grid with product count badges.
6. **Dealers & Distributors** (`/dealers`): Filterable directory (by State, City, Dealer Type, Search), company logo, address, contact details, direct calling links.
7. **Government Supply** (`/government-supply`): Tender execution process, CPWD, PWD, Railways & Defense procurement details.
8. **Authorities & Certifications** (`/certifications`): Official compliance badges and certificates.
9. **MSME Page** (`/msme`): Statutory EMD waiver and public procurement policy benefits.
10. **ISO Page** (`/iso`): 5-Point Quality Assurance Inspection Policy under ISO 9001:2015.
11. **GeM Page** (`/gem`): Government e-Marketplace vendor portal details, L1 direct cart order & custom bid options.
12. **Gallery** (`/gallery`): Categorized image gallery of project dispatches and sub-station installations.
13. **Industries / Applications** (`/industries`): Power & Utilities, Railways, Public Works, Universities, Water Supply, Solar Energy.
14. **Become a Dealer** (`/become-a-dealer`): Complete multi-step dealer application form with client-side reactive validation & API storage.
15. **Request Quote** (`/enquiry`): Commercial quotation request form for government BOQ rates and bulk orders.
16. **Contact Us** (`/contact`): Contact details, helpline numbers, corporate address, direct contact form.
17. **Privacy Policy** (`/privacy-policy`)
18. **Terms & Conditions** (`/terms-and-conditions`)

### 2. Administrative Control Panel (`/admin/*`)
- **Admin Login** (`/admin/login`): Secured with JWT bearer tokens.
- **Admin Guard**: Restricts access to authorized admin sessions.
- **Executive Dashboard** (`/admin/dashboard`): Dynamic real-time counters (Products, Categories, Active Dealers, Certifications, Quote Enquiries, Dealer Registrations, Contact Messages) & quick action shortcuts.
- **Product Management** (`/admin/products`): Full CRUD, image upload, featured toggle, status publish toggle, live search & category filter.
- **Category Management** (`/admin/categories`): Full CRUD + image upload + product count tracking.
- **Dealer Management** (`/admin/dealers`): Full CRUD + logo upload + region filters.
- **Certifications Management** (`/admin/certifications`): Full CRUD + document upload.
- **Gallery Management** (`/admin/gallery`): Full CRUD + category tags.
- **Enquiry Management** (`/admin/enquiries`): Review quotes, change status (`New`, `Contacted`, `In Progress`, `Completed`, `Rejected`).
- **Dealer Application Management** (`/admin/dealer-applications`): Review registrations, change status (`Pending`, `Under Review`, `Approved`, `Rejected`).
- **Contact Messages** (`/admin/contact-messages`): Read user queries, mark read/unread.
- **Site Settings & Security** (`/admin/settings`): Edit corporate phone, email, address, GeM/MSME IDs, hero copy, and change admin password.

---

## Default Admin Credentials

- **URL**: `http://localhost:4200/admin/login`
- **Email**: `admin@geetamtraders.com`
- **Password**: `Admin@123`

---

## Installation & Setup Instructions

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MySQL Server (Optional — automatic fallback to SQLite database `geetam_traders.sqlite` is built-in!)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: MySQL Database Setup (Optional)
If you wish to use MySQL:
1. Start your local MySQL service (e.g. XAMPP, WAMP, or MySQL Server).
2. Create database `geetam_traders`:
```sql
CREATE DATABASE geetam_traders;
```
3. Import the SQL file:
```bash
mysql -u root -p geetam_traders < database/geetam_traders.sql
```
4. Create a `.env` file in project root:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=geetam_traders
JWT_SECRET=geetam_traders_secret_jwt_key_2026
```

### Step 3: Start REST API Backend Server
```bash
node server/server.js
```
The server will start on `http://localhost:5000`. Seed data (products, categories, dealers, certificates, admin account) will auto-populate automatically on initial start!

### Step 4: Run Frontend Angular App
```bash
npm start
```
Open your browser at `http://localhost:4200`.

---

## Project Folder Structure

```
geetam-traders/
├── database/
│   └── geetam_traders.sql              # MySQL schema & initial seed tables
├── server/
│   ├── config/
│   │   └── db.js                        # DB abstraction layer (MySQL + SQLite fallback)
│   ├── controllers/                     # REST API Controllers
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── categoryController.js
│   │   ├── dealerController.js
│   │   ├── certificationController.js
│   │   ├── galleryController.js
│   │   ├── enquiryController.js
│   │   ├── dealerAppController.js
│   │   ├── contactController.js
│   │   └── settingController.js
│   ├── middleware/                      # Auth JWT & Upload Engine
│   ├── routes/
│   │   └── api.js                       # Express Router API routes
│   ├── seed.js                          # Database Seeder
│   └── server.js                        # Express Main Entry Point
├── src/
│   ├── app/
│   │   ├── admin/                       # Admin Control Panel Module
│   │   │   ├── layout/
│   │   │   ├── login/
│   │   │   ├── dashboard/
│   │   │   ├── products/
│   │   │   ├── categories/
│   │   │   ├── dealers/
│   │   │   ├── certifications/
│   │   │   ├── gallery/
│   │   │   ├── enquiries/
│   │   │   ├── dealer-apps/
│   │   │   ├── contact-messages/
│   │   │   └── settings/
│   │   ├── core/                        # Guards, Interceptors, Models, Services
│   │   │   ├── guards/admin.guard.ts
│   │   │   ├── interceptors/auth.interceptor.ts
│   │   │   ├── models/models.ts
│   │   │   └── services/
│   │   ├── pages/                       # 18 Public Website Pages
│   │   └── shared/                      # Navbar, Footer, Quote Modal, Toast
```
