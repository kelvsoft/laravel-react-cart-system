<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CartController extends Controller
{
    /**
     * Add an item to the user's shopping cart.
     * Includes stock validation to prevent over-ordering.
     */
    public function store(Request $request)
    {
        // Ensure the product exists and the quantity is a valid number
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'sometimes|integer|min:1',
        ]);

        $user = auth()->user();
        $product = Product::findOrFail($request->product_id);
        $qtyToAdd = $request->input('quantity', 1);

        // Check current cart state to calculate total requested quantity
        $existingCartItem = $user->cartItems()->where('product_id', $product->id)->first();
        $currentQty = $existingCartItem ? $existingCartItem->quantity : 0;

        // Real-time Inventory Guard: Ensure user cannot add more than what's in the warehouse
        if ($currentQty + $qtyToAdd > $product->stock_quantity) {
            throw ValidationException::withMessages([
                'product_id' => "Only {$product->stock_quantity} units available."
            ]);
        }

        //Persistence: Update the quantity if it exists, otherwise create a new record
        $user->cartItems()->updateOrCreate(
            ['product_id' => $product->id],
            ['quantity' => $qtyToAdd] // Better practice for concurrency
        );

        return back();
    }

    /**
     * Update the quantity of an existing item in the cart.
     * Synchronizes cart quantity with available product stock.
     */
    public function update(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $user = auth()->user();
        $product = Product::findOrFail($request->product_id);

        //Validation Guard: Check stock levels before allowing update
        if ($request->quantity > $product->stock_quantity) {
            throw ValidationException::withMessages([
                'quantity' => "Quantity exceeds available stock ({$product->stock_quantity})."
            ]);
        }
        // Atomically update the line item quantity
        $user->cartItems()
            ->where('product_id', $request->product_id)
            ->update(['quantity' => $request->quantity]);

        return back();
    }

    /**
     * Remove a specific item from the user's cart.
     */
    public function destroy(Request $request)
    {
        $user = auth()->user();
        // Use the relationship to ensure the user can only delete their own items
        $user->cartItems()->where('product_id', $request->product_id)->delete();
        return back();
    }
}