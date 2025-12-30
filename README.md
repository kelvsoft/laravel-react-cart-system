# TrustShop - Advanced E-commerce Cart System

A high-performance shopping cart built with **Laravel 11**, **Inertia.js**, and **React**.

## 🚀 Key Features
- **Persistent DB Cart:** Cart items are tied to the User model, not sessions, for cross-device consistency.
- **Background Jobs:** Automated Low-Stock notifications using Laravel Queues.
- **Admin Insights:** Dedicated dashboard for monitoring stock levels and sales.
- **Transaction Safety:** Secure checkout process using Database Transactions.
- **Email Integration:** Order confirmations and admin alerts via Mailtrap.

## 🛠️ Installation & Setup
1. Clone the repo: `git clone https://github.com/kelvsoft/laravel-react-cart-system.git`
2. Install PHP dependencies: `composer install`
3. Install JS dependencies: `npm install && npm run build`
4. Set up your `.env` (Add your DB and Mailtrap credentials).
5. Run Migrations & Seeders: `php artisan migrate:fresh --seed`
6. **Important:** Start the queue worker to process stock alerts:
   ```bash
   php artisan queue:work