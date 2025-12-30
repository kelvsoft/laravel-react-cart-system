<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Jobs\CheckStockLevel;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderConfirmed;

class CheckoutController extends Controller
{
    public function store(Request $request)
    {
        $user = auth()->user();
        $cartItems = $user->cartItems()->with('product')->get();

        if ($cartItems->isEmpty()) {
            return back()->withErrors(['message' => 'Your cart is empty!']);
        }

        // We define the order variable outside so we can use it for the email later
        $order = null;

        DB::transaction(function () use ($user, $cartItems, &$order) {
            //  Create the Order
            $order = Order::create([
                'user_id' => $user->id,
                'total_price' => $cartItems->sum(fn($item) => $item->product->price * $item->quantity),
            ]);

            foreach ($cartItems as $item) {
                $product = $item->product;

                //  Reduce Stock
                $product->decrement('stock_quantity', $item->quantity);

                //  Save Order Item
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item->quantity,
                    'price_at_purchase' => $product->price,
                ]);

                //  DISPATCH THE JOB
                CheckStockLevel::dispatch($product);
            }

            //  Clear Cart
            $user->cartItems()->delete();
        });

        //  SEND THE EMAIL (Outside the transaction for safety)
        if ($order) {
            Mail::to($user->email)->send(new OrderConfirmed($order));
        }

        return redirect()->route('dashboard')->with('success', 'Order placed successfully! Check your email.');
    }
}