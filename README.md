# 🌱 Local Veggies Marketplace

A lightweight, full-stack local produce marketplace built with **Node.js**, **Express**, and **Supabase (PostgreSQL)**. Features role-based accounts (Vendors & Customers), real-time stock management, individual vendor stall profiles with Google Maps directions, dynamic shopping cart with fulfillment options (Shop Pickup vs Home Delivery), and enquiry tracking.

---

## 🗄️ Supabase Database Setup

1. Create a project in [Supabase](https://supabase.com/dashboard) (or open your existing one).
2. Open **SQL Editor** and run the full contents of `supabase/schema.sql`.
3. Copy `.env.example` to `.env` (recommended so keys stay out of Git) **or** paste your Project URL and Publishable Key directly into `database.js`:
   - `SUPABASE_URL` — from **Project Settings → Data API**
   - `SUPABASE_PUBLISHABLE_KEY` — from **Project Settings → API Keys → Publishable key**
   - *(Recommended for production / Render with RLS enabled)*: set `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`) in `.env` / Render environment variables instead of relying on the publishable key.
4. *(Optional)* Import your existing sample records from `data.json`:
   ```bash
   npm run seed
   ```
   Then run the sequence sync `SELECT setval(...)` lines at the bottom of `supabase/schema.sql` in the SQL Editor.

### Backup & Restore
- **Create a backup** (exports all tables to `backups/backup-YYYY-MM-DD_HH-mm-ss.json` and updates `backups/latest.json`; `backups/` is gitignored so user data stays private):
  ```bash
  npm run backup
  ```
- **Restore from the latest backup** (or pass a specific snapshot path):
  ```bash
  npm run restore
  npm run restore -- backups/backup-2026-12-26_10-25-00.json
  ```
*(On Windows PowerShell where `npm.ps1` is blocked, use `npm.cmd run backup` / `npm.cmd run restore`.)*

---

## 🚀 How to Run the App from GitHub

### 1. Clone the Repository
```bash
git clone https://github.com/deepalideepu562-stack/Local-Veggis.git
cd Local-Veggis
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Supabase
Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (and ideally `SUPABASE_SECRET_KEY` for production) in `.env` or `database.js`.

### 4. Start the Server
```bash
npm start
```
*Or directly with Node:*
```bash
node server.js
```

### 5. Open in Your Browser
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 🌐 How to Deploy Live on the Web (Free)

Because this app has a dynamic Node.js backend (`server.js` with APIs for orders, auth, and enquiries), you can host it live online using **Render** (free):

1. Go to [Render.com](https://render.com) and sign in with your GitHub account.
2. Click **New +** > **Web Service**.
3. Select your repository: `deepalideepu562-stack/Local-Veggis`.
4. Configure settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**: add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (or `SUPABASE_PUBLISHABLE_KEY` if you configured RLS policies).
5. Click **Create Web Service**.
Render will build and give you a live public URL that anyone can access!

---

## 🔑 Demo Login Accounts

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Customer** | `customer@veggies.com` | `customer123` | Priya Sharma (Browse veggies, Cart, Orders, Enquiries) |
| **Vendor** | `vendor@veggies.com` | `vendor123` | Ramesh Patel (*Green Fresh Veggies*, Gandhi Road) |
| **Vendor 2** | `lakshmi@veggies.com` | `vendor123` | Lakshmi Devi (*Lakshmi Vegetables*, Station Road) |

---

## ✨ Features

- **Separate Portals**: Dedicated authentication and dashboard flows for Vendors and Customers.
- **Customer Shopping**:
  - Live search and category filters.
  - Image cards with real-time stock indicators.
  - Quantity selection and dynamic shopping cart with auto-calculated totals.
  - Choose between **🏪 Shop Pickup** (Free) and **🚚 Home Delivery** (₹30, or Free over ₹200).
  - Track live order status.
- **Vendor Management**:
  - Add, edit, and delete vegetable listings.
  - Automatic alerts for unsold vegetables ($\ge 2$ days) and expiry date warnings.
  - Reply to customer enquiries with status updates (*Accepted* / *Rejected*).
- **Vendor Shop Profiles & Directions**:
  - View individual vendor shop details: operating hours, stall address, phone number.
  - One-click **Google Maps Directions** link to locate stalls in person.

