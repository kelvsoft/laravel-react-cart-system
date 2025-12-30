<div style="font-family: sans-serif; padding: 20px; color: #333;">
    <h1 style="color: #2563eb;">Order Confirmed!</h1>
    <p>Hi {{ $order->user->name }},</p>
    <p>Thank you for your purchase. We are processing your order now.</p>
    
    <div style="background: #f3f4f6; padding: 15px; border-radius: 10px; margin: 20px 0;">
        <h3 style="margin-top: 0;">Order Summary</h3>
        <p><strong>Order ID:</strong> #{{ $order->id }}</p>
        <p><strong>Total Amount:</strong> ₦{{ number_format($order->total_price, 2) }}</p>
    </div>

    <p>You can view your order status in your dashboard.</p>
    <br>
    <p>Best regards,<br><strong>TrustShop Team</strong></p>
</div>