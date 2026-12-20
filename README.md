# 🛍️ E-Commerce Storefront & Admin: Next.js 15

A storefront and admin dashboard for an e-commerce platform, built with **Next.js 15 (App Router)**,
**React 19**, **TypeScript** and **Tailwind CSS 4**. It talks to the Laravel 12 REST API in
[Ecommerce_NextJS_Laravel_12](https://github.com/NasirUddin93/Ecommerce_NextJS_Laravel_12).

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Storefront
- Home page with category banners and featured products
- Shop page with a filter sidebar and switchable grid and list layouts
- Product details page with an image gallery, product info, reviews and recommendations
- New arrivals, best sellers, sale and offers pages
- Cart (React Context) and checkout
- About and contact pages

### Admin dashboard (`/admin`)
- Admin login with a Laravel Sanctum token
- Dashboard and reports
- Full management screens for products, variants, sizes, brands and categories
- Orders, order items, payments, transactions and order shipping
- Discounts, coupons and coupon usage
- Reviews, wishlists, notifications and inventory logs
- Users and shipping methods

## 🧱 Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, lucide-react icons |
| Language | TypeScript 5 |
| State | React Context (cart) |
| Backend | Laravel 12 REST API with Sanctum |

## 📁 Project structure

```
app/
├── admin/          # Admin dashboard: one folder per resource (list, create, edit)
├── components/     # Storefront UI: product cards, filters, gallery, banners
├── contexts/       # CartContext
├── common/http.tsx # API base URL, admin token and image URL helpers
├── shop/ cart/ checkout/ categories/ best-sellers/ new-arrivals/ sale/ offers/
└── about/ contact/ orders/
```

## 🚀 Getting started

**Requirements:** Node.js 20+, and the [Laravel backend](https://github.com/NasirUddin93/Ecommerce_NextJS_Laravel_12) running.

```bash
git clone https://github.com/NasirUddin93/Ecommerce_NextJS_Laravel_12_frontend.git
cd Ecommerce_NextJS_Laravel_12_frontend

npm install
cp .env.example .env.local   # set NEXT_PUBLIC_LARAVEL_URL to your backend URL
npm run dev                  # http://localhost:3000
```

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_LARAVEL_URL` | `http://127.0.0.1:8000` | Base URL of the Laravel backend. The API is read from `<url>/api`. |

Open `/admin/login` and sign in with a user whose role is `admin`. The backend README explains how to create one.

## 🗺️ Roadmap

- [ ] Customer accounts and order history
- [ ] Payment gateway integration
- [ ] Server-side data fetching and caching for product pages
- [ ] Unit and end-to-end tests
- [ ] Live demo deployment

## 🤝 Contributing

Issues and pull requests are welcome. If you find this project useful, please consider giving it a ⭐.

## 📄 License

Released under the [MIT License](LICENSE).

## 👤 Author

**Nasir Uddin**, Full Stack Software Engineer (Laravel and React)
GitHub: [@NasirUddin93](https://github.com/NasirUddin93)
