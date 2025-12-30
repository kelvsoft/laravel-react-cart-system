import { Head, Link } from '@inertiajs/react';
import React from 'react';
// import { LogOut, LayoutDashboard, History } from 'lucide-react';
import {
    AlertTriangle,
    History,
    LayoutDashboard,
    LogOut,
    Package,
    ShoppingBag,
    TrendingUp,
} from 'lucide-react';
import ThemeToggle from '../ThemeToggle';
export default function AdminPanel({ stats, inventoryAlerts, recentOrders }) {
    // Safety Fallbacks to prevent "Cannot read properties of undefined"
    const lowStockCount = inventoryAlerts?.lowStock?.length || 0;
    const outOfStockCount = inventoryAlerts?.outOfStock?.length || 0;
    const orders = recentOrders || [];

    return (
        <div className="min-h-screen bg-gray-50 p-4 transition-colors duration-300 md:p-8 dark:bg-slate-950">
            <Head title="Admin Panel" />

            {/* TOP NAVIGATION BAR */}
            <div className="mx-auto mb-10 flex max-w-7xl items-center justify-between">
                <header>
                    <div className="mb-1 flex items-center gap-2">
                        <LayoutDashboard
                            className="text-blue-600 dark:text-blue-400"
                            size={24}
                        />
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                            Store Overview
                        </h1>
                    </div>
                    <p className="font-medium text-gray-500 dark:text-slate-400">
                        Real-time inventory and sales performance.
                    </p>
                </header>

                {/* ACTIONS: Theme and Logout grouped together */}
                <div className="flex items-center gap-3">
                    <ThemeToggle />

                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2 font-bold text-gray-700 shadow-sm transition-all duration-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                    >
                        <LogOut size={18} />
                        <span className="hidden md:inline">Logout</span>
                    </Link>
                </div>
            </div>

            <div className="mx-auto max-w-7xl">
                {/* STATS CARDS */}
                <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        label="Revenue"
                        value={`₦${Number(stats?.totalSales || 0).toLocaleString()}`}
                        icon={<TrendingUp />}
                        color="blue"
                    />
                    <StatCard
                        label="Total Orders"
                        value={stats?.totalOrders || 0}
                        icon={<ShoppingBag />}
                        color="green"
                    />
                    <StatCard
                        label="Low Stock"
                        value={lowStockCount}
                        icon={<AlertTriangle />}
                        color="yellow"
                    />
                    <StatCard
                        label="Out of Stock"
                        value={outOfStockCount}
                        icon={<Package />}
                        color="red"
                    />
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* INVENTORY ALERTS SECTION */}
                    <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 text-xl font-bold dark:text-white">
                                <AlertTriangle
                                    className="text-red-500"
                                    size={20}
                                />{' '}
                                Warehouse Alerts
                            </h2>
                            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600 dark:bg-red-900/30 dark:text-red-400">
                                Needs Attention
                            </span>
                        </div>

                        <div className="max-h-[400px] space-y-3 overflow-y-auto pr-2">
                            {/* 1. SHOW OUT OF STOCK FIRST (Highest Priority - Red) */}
                            {inventoryAlerts?.outOfStock?.map((product) => (
                                <div
                                    key={product.id}
                                    className="transition-hover flex items-center justify-between rounded-2xl border border-red-100 bg-red-50/50 p-4 hover:scale-[1.01] dark:border-red-900/30 dark:bg-red-950/20"
                                >
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-red-700 dark:text-red-400">
                                            {product.name}
                                        </span>
                                        <span className="text-xs font-bold text-red-500 uppercase">
                                            Empty Shelf
                                        </span>
                                    </div>
                                    <span className="rounded-lg bg-red-600 px-3 py-1 font-bold text-white shadow-sm">
                                        0 left
                                    </span>
                                </div>
                            ))}

                            {/* 2. SHOW LOW STOCK SECOND (Warning - Orange) */}
                            {inventoryAlerts?.lowStock?.map((product) => (
                                <div
                                    key={product.id}
                                    className="transition-hover flex items-center justify-between rounded-2xl border border-orange-100 bg-orange-50/50 p-4 hover:scale-[1.01] dark:border-orange-900/30 dark:bg-orange-950/20"
                                >
                                    <span className="font-semibold text-gray-800 dark:text-slate-200">
                                        {product.name}
                                    </span>
                                    <span className="rounded-lg bg-white px-3 py-1 font-bold text-orange-600 shadow-sm dark:bg-slate-800 dark:text-orange-400">
                                        {product.stock_quantity} left
                                    </span>
                                </div>
                            ))}

                            {/* 3. EMPTY STATE */}
                            {lowStockCount === 0 && outOfStockCount === 0 && (
                                <div className="py-10 text-center">
                                    <Package
                                        className="mx-auto mb-2 text-gray-300 dark:text-slate-700"
                                        size={48}
                                    />
                                    <p className="text-gray-500 dark:text-slate-500">
                                        Inventory levels are healthy.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* RECENT ORDERS SECTION */}
                    <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-6 flex items-center gap-2">
                            <History className="text-blue-500" size={20} />
                            <h2 className="text-xl font-bold dark:text-white">
                                Recent Transactions
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b text-xs tracking-wider text-gray-400 uppercase dark:border-slate-800">
                                        <th className="pb-4 font-medium">
                                            Order ID
                                        </th>
                                        <th className="pb-4 font-medium">
                                            Customer
                                        </th>
                                        <th className="pb-4 text-right font-medium">
                                            Amount
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y dark:divide-slate-800">
                                    {orders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="group transition-colors hover:bg-gray-50 dark:hover:bg-slate-800/50"
                                        >
                                            <td className="py-4 font-bold text-gray-700 dark:text-slate-300">
                                                #{order.id}
                                            </td>
                                            <td className="py-4 text-gray-600 dark:text-slate-400">
                                                {order.user?.name || 'Guest'}
                                            </td>
                                            <td className="py-4 text-right font-bold text-emerald-600 dark:text-emerald-400">
                                                ₦
                                                {Number(
                                                    order.total_price,
                                                ).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon, color }) {
    const colors = {
        blue: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400',
        green: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400',
        yellow: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400',
        red: 'text-rose-600 bg-rose-50 dark:bg-rose-900/20 dark:text-rose-400',
    };

    return (
        <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-5">
                <div className={`rounded-2xl p-4 ${colors[color]}`}>
                    {React.cloneElement(icon, { size: 28 })}
                </div>
                <div>
                    <p className="mb-1 text-xs font-bold tracking-widest text-gray-400 uppercase dark:text-slate-500">
                        {label}
                    </p>
                    <p className="text-2xl leading-none font-black text-gray-900 dark:text-white">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}
