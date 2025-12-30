<x-mail::message>
# Low Stock Warning

The following product is running low in the warehouse:

**Product:** {{ $product->name }}  
**Current Stock:** {{ $product->stock_quantity }} units  

Please restock this item soon to avoid missing out on sales.

<x-mail::button :url="config('app.url') . '/admin/products'">
View Inventory
</x-mail::button>

Thanks,<br>
{{ config('app.name') }} System
</x-mail::message>