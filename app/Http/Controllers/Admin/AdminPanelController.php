<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Order;
use App\Models\User;
use Inertia\Inertia;

class AdminPanelController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/AdminPanel', [
            'stats' => [
                'totalSales'    => Order::sum('total_price'),
                'totalOrders'   => Order::count(),
                'totalProducts' => Product::count(),
                'totalCustomers'=> User::count(),
            ],
            // This is what the Background Job monitors
            'inventoryAlerts' => [
                'lowStock' => Product::where('stock_quantity', '>', 0)
                                     ->where('stock_quantity', '<=', 5) // You can call this the "Alert Threshold"
                                     ->get(),
                'outOfStock' => Product::where('stock_quantity', '<=', 0)
                                       ->get(),
            ],
            'recentOrders' => Order::with('user')->latest()->take(5)->get(),
        ]);
    }
}