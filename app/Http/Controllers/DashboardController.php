<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        return Inertia::render('Dashboard', [
            // List of all products for the ProductsView
            'products' => Product::all(),
            
            // The user's specific cart items (Database Persistent)
            'cartItems' => $user->cartItems()->with('product')->get(),
            
            // The user's order history for the OrdersView
            'orders' => auth()->user()->orders()->latest()->get(),
            
            // Basic auth data
            'auth' => [
                'user' => $user
            ]
        ]);
    }
}