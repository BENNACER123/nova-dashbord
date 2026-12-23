# NOVA Dashboard

A responsive admin dashboard for an e-commerce store, built with React, Vite and Tailwind CSS. It includes product, order and customer management, an analytics overview with charts, a settings page, and a simple demo authentication flow.

🔗 **Live Demo:** [nova-dashbord.vercel.app](https://nova-dashbord.vercel.app/)

## ✨ Features

- **Dashboard overview** — key stats (revenue, orders, customers, products), sales chart, top products and recent orders.
- **Products** — add, edit and delete products, search and filter by status, data persisted in `localStorage`.
- **Orders** — search, filter by status, view order details in a modal, update order status.
- **Customers** — search, filter by status, view customer details and order history.
- **Analytics** — revenue trend, orders by status, top products and category breakdown, filterable by period.
- **Settings** — profile, store info, notification preferences and security tabs.
- **Authentication (demo)** — a login page protects all dashboard routes; any non-empty email/password works (no backend yet).
- **Responsive design** — the sidebar becomes a sliding drawer on mobile/tablet, with a hamburger menu in the top bar.

## 🛠️ Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) — charts
- [Lucide React](https://lucide.dev/) — icons

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# build for production
npm run build

# preview the production build
npm run preview
```

The app will be available at `http://localhost:5173`.

### Demo login

There is no real backend yet, so any non-empty email and password will sign you in, e.g.:

- Email: `admin@test.com`
- Password: `123456`

## 📁 Project Structure

```
src/
├── components/       # Reusable UI pieces (Sidebar, Navbar, charts, stat cards, ProtectedRoute...)
├── data/             # Mock data (orders, products, customers)
├── layouts/          # DashboardLayout (sidebar + navbar + page outlet)
├── pages/            # One file per route (Dashboard, Products, Orders, Customers, Analytics, Settings, Login)
├── App.jsx           # Route definitions
├── main.jsx          # App entry point
└── index.css         # Tailwind entry + global styles
```

## 🗺️ Routes

| Path         | Page      | Protected |
| ------------ | --------- | --------- |
| `/login`     | Login     | No        |
| `/`          | Dashboard | Yes       |
| `/products`  | Products  | Yes       |
| `/orders`    | Orders    | Yes       |
| `/customers` | Customers | Yes       |
| `/analytics` | Analytics | Yes       |
| `/settings`  | Settings  | Yes       |

## 📌 Roadmap / Ideas

- Connect to a real backend/database (e.g. Supabase) instead of mock data.
- Real authentication (hashed passwords, sessions/JWT).
- Functional global search and a real notifications panel.
- Table pagination, sorting and bulk actions.
- Dark mode.
- Export orders/analytics to CSV or PDF.

## 📄 License

This project is for personal/portfolio use.
