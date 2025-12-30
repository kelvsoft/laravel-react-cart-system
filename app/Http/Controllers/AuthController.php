<?php

namespace App\Http\Controllers;

use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AuthController extends Controller
{
    /**
     * Show the login page
     */
    public function create()
    {
        return Inertia::render('auth/login');
    }

    /**
     * Show the registration page
     */
    public function createRegister()
    {
        // Matches resources/js/Pages/auth/register.jsx
        return Inertia::render('auth/register');
    }

    /**
     * Handle registration
     */
    public function storeRegister(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|confirmed|min:8',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        Auth::login($user);

        // Optional: Merge cart here too if you want registration to pick up guest items
        if ($request->has('guest_cart')) {
            $this->mergeGuestCart($user, $request->input('guest_cart'));
        }

        return redirect()->route('products.index');
    }

    /**
     * Handle the login attempt
     */
    public function store(LoginRequest $request) 
{
    $request->authenticate();
    $request->session()->regenerate();

    $user = Auth::user();

    if ($request->has('guest_cart')) {
        $this->mergeGuestCart($user, $request->input('guest_cart'));
    }

    // 🔥 ROLE-BASED REDIRECT
    if ($user->role === 'admin') {
        return redirect()->route('admin.panel');
    }

    return redirect()->route('dashboard');
}

    protected function mergeGuestCart($user, $guestCart)
    {
        $cartData = is_array($guestCart) ? $guestCart : json_decode($guestCart, true);
        
        if (!$cartData) return;

        foreach ($cartData as $item) {
            $user->cartItems()->updateOrCreate(
                ['product_id' => $item['id']],
                ['quantity' => DB::raw("quantity + " . (int) $item['quantity'])]
            );
        }
    }

    public function destroy(Request $request)
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}