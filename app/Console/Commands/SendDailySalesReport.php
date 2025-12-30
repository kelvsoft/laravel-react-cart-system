<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Order;
use App\Mail\DailySalesReportMail;
use Illuminate\Support\Facades\Mail;
use Carbon\Carbon;

class SendDailySalesReport extends Command
{
    // Make sure this signature matches what you put in routes/console.php
    protected $signature = 'app:send-daily-sales-report';
    protected $description = 'Send a summary of today\'s sales to the admin';

    public function handle()
    {
        $this->info('Generating daily sales report...');

        // 1. Get today's orders
        $today = Carbon::today();
        $orders = Order::whereDate('created_at', $today)->with('items.product')->get();

        if ($orders->isEmpty()) {
            $this->warn('No sales found for today.');
            // Optional: You could still send an email saying "0 sales" 
            // but usually we just log it.
            return;
        }

        // 2. Calculate totals
        $totalRevenue = $orders->sum('total_price');
        $totalItemsSold = $orders->sum(function($order) {
            return $order->items->sum('quantity');
        });

        $reportData = [
            'date' => $today->format('d M Y'),
            'total_revenue' => $totalRevenue,
            'total_orders' => $orders->count(),
            'total_items_sold' => $totalItemsSold
        ];

        // 3. Send Email
        Mail::to('admin@trustfactory.de')->send(new DailySalesReportMail($reportData));

        $this->info('Report sent successfully!');
    }
}