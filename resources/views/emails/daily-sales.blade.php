<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 15px; }
        .header { text-align: center; padding-bottom: 20px; border-bottom: 2px solid #3b82f6; }
        .stat-grid { display: flex; justify-content: space-between; margin: 25px 0; }
        .stat-card { text-align: center; flex: 1; padding: 10px; background: #f8fafc; margin: 5px; border-radius: 10px; }
        .label { font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: bold; }
        .value { font-size: 18px; font-weight: 800; color: #1e293b; display: block; }
        .footer { font-size: 12px; text-align: center; color: #94a3b8; margin-top: 30px; }
        .highlight { color: #2563eb; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2 style="margin:0;">Daily Sales Summary</h2>
            <p style="color: #64748b; margin: 5px 0;">Report for <strong>{{ $reportData['date'] }}</strong></p>
        </div>

        <div style="margin-top: 20px; text-align: center;">
            <p>Hello Admin, here is the performance breakdown for today:</p>
        </div>

        <div class="stat-grid">
            <div class="stat-card">
                <span class="label">Revenue</span>
                <span class="value highlight">₦{{ number_format($reportData['total_revenue'], 2) }}</span>
            </div>
            <div class="stat-card">
                <span class="label">Orders</span>
                <span class="value">{{ $reportData['total_orders'] }}</span>
            </div>
            <div class="stat-card">
                <span class="label">Items Sold</span>
                <span class="value">{{ $reportData['total_items_sold'] }}</span>
            </div>
        </div>

        <div style="text-align: center; margin-top: 30px;">
            <a href="{{ url('/admin/dashboard') }}" 
               style="background: #2563eb; color: white; padding: 12px 25px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">
               View Full Dashboard
            </a>
        </div>

        <div class="footer">
            <p>TrustFactory Inventory System &bull; Automated Report</p>
        </div>
    </div>
</body>
</html>