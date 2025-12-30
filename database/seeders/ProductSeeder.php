<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Premium Wireless Headphones',
                'description' => 'High-fidelity audio with active noise cancellation.',
                'price' => 45000.00,
                'stock_quantity' => 150, // Healthy stock
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
            ],
            [
                'name' => 'Mechanical Gaming Keyboard',
                'description' => 'RGB backlit with silent red switches.',
                'price' => 25500.00,
                'stock_quantity' => 3, // LOW STOCK - Will trigger yellow badge
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
            ],
            [
                'name' => 'Ultra-Wide Monitor 34"',
                'description' => '4K Curved display for immersive productivity.',
                'price' => 185000.00,
                'stock_quantity' => 0, // OUT OF STOCK - Will trigger red badge
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
            ],
            [
                'name' => 'Ergonomic Office Chair',
                'description' => 'Breathable mesh with lumbar support.',
                'price' => 65000.00,
                'stock_quantity' => 5, // LOW STOCK - Will trigger yellow badge
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
            ],
            [
                'name' => 'USB-C Fast Charger',
                'description' => '65W Power delivery for laptops and phones.',
                'price' => 12000.00,
                'stock_quantity' => 50, // Healthy stock
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}