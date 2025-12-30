<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    // Mass assignable fields
    protected $fillable = [
        'name',
        'price',
        'stock_quantity',
        'image',
    ];

    /**
     * Optional: define relationship with cart items
     */
    public function cartItems()
    {
        return $this->hasMany(CartItem::class);
    }
}
