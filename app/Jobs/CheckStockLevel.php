<?php

namespace App\Jobs;

use App\Models\Product;
use App\Mail\LowStockAlert;
use Illuminate\Support\Facades\Mail;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class CheckStockLevel implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function __construct(public Product $product) {}

    public function handle(): void
    {
        // Use <= 5 so it triggers exactly when it hits the limit
        if ($this->product->stock_quantity <= 5) {
            Mail::to('admin@trustshop.com')->send(new LowStockAlert($this->product));
        }
    }
}