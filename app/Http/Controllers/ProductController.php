<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Display the main customer dashboard.
     * Fetches all available products and the current user's cart state.
     */
    public function index()
    {
        return Inertia::render('Dashboard', [
            // Fetch all products to display in the shop grid
            'products' => Product::all(),
            /**
             *  Fetch the authenticated user's cart items.
             * We use 'with(product)' (Eager Loading) to prevent the N+1 query problem,
             * ensuring we get product details (name, price, image) in a single database hit.
             */
            'cartItems' => auth()->user()->cartItems()->with('product')->get()
        ]);
    }
}