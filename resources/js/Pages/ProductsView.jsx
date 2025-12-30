import React from 'react';
import { router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Trash2, Search, AlertTriangle } from 'lucide-react';

export default function ProductsView({ products, cartItems, onNotify }) {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [confirmDelete, setConfirmDelete] = React.useState(null); 

    const getQuantity = (id) => cartItems.find(i => i.product_id === id)?.quantity || 0;

    const updateCart = (id, qty, stock) => {
        if (qty < 0) return;
        if (qty > stock) {
            // Using onNotify for the error message too!
            onNotify(`Only ${stock} items available!`);
            return;
        }
        
        const url = qty === 0 ? '/cart/remove' : (getQuantity(id) === 0 ? '/cart/add' : '/cart/update');
        
        router.post(url, { product_id: id, quantity: qty }, { 
            preserveScroll: true,
            onSuccess: () => {
                setConfirmDelete(null);
                
                // --- TRIGGER NOTIFICATION BASED ON ACTION ---
                if (qty === 0) {
                    onNotify("Removed from cart");
                } else if (getQuantity(id) === 0) {
                    onNotify("Added to cart! 🛒");
                } else {
                    onNotify("Cart updated");
                }
            } 
        });
    };

    const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-6 relative">
            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="w-full pl-10 pr-4 py-2 rounded-xl border dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" 
                    onChange={e => setSearchTerm(e.target.value)} 
                    value={searchTerm}
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(product => {
                    const qty = getQuantity(product.id);
                    const isLowStock = product.stock_quantity > 0 && product.stock_quantity <= 5;
                    const isOutOfStock = product.stock_quantity <= 0;

                    return (
                        <motion.div key={product.id} layout className="overflow-hidden bg-white dark:bg-gray-800 rounded-2xl border dark:border-gray-700 shadow-sm flex flex-col">
                            
                            {/* Product Image */}
                            <div className="relative w-full h-48 bg-gray-100 dark:bg-gray-700">
                                <img 
                                    src={product.image ? (product.image.startsWith('http') ? product.image : `/storage/${product.image}`) : '/images/placeholder.png'} 
                                    alt={product.name}
                                    className={`w-full h-full object-cover ${isOutOfStock ? 'grayscale opacity-50' : ''}`}
                                />
                                {isOutOfStock && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                        <span className="bg-red-600 text-white px-3 py-1 rounded-lg font-bold text-sm uppercase">Sold Out</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-4 flex-1 flex flex-col">
                                <div className="mb-2">
                                    <h3 className="font-bold text-lg dark:text-white">{product.name}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        {isOutOfStock ? (
                                            <span className="text-xs font-bold text-red-500">Out of Stock</span>
                                        ) : isLowStock ? (
                                            <span className="text-xs font-bold text-orange-500 flex items-center gap-1">
                                                <AlertTriangle size={12} /> Only {product.stock_quantity} left!
                                            </span>
                                        ) : (
                                            <span className="text-xs font-medium text-green-500 italic">In Stock ({product.stock_quantity})</span>
                                        )}
                                    </div>
                                </div>

                                <p className="text-2xl font-black text-blue-600 mb-4">₦{Number(product.price).toLocaleString()}</p>
                                
                                <div className="mt-auto">
                                    {qty > 0 ? (
                                        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 p-2 rounded-xl">
                                            <div className="flex items-center gap-3">
                                                <button onClick={() => updateCart(product.id, qty - 1, product.stock_quantity)} className="p-1 bg-white dark:bg-gray-600 rounded-full shadow dark:text-white hover:bg-gray-100 transition-colors"><Minus size={16}/></button>
                                                <span className="font-bold dark:text-white text-center w-4">{qty}</span>
                                                <button onClick={() => updateCart(product.id, qty + 1, product.stock_quantity)} className="p-1 bg-white dark:bg-gray-600 rounded-full shadow dark:text-white hover:bg-gray-100 transition-colors" disabled={qty >= product.stock_quantity}><Plus size={16}/></button>
                                            </div>
                                            <button onClick={() => setConfirmDelete(product)} className="text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                                <Trash2 size={18}/>
                                            </button>
                                        </div>
                                    ) : (
                                        <button 
                                            disabled={isOutOfStock}
                                            onClick={() => updateCart(product.id, 1, product.stock_quantity)} 
                                            className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold flex justify-center gap-2 hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                                        >
                                            <ShoppingCart size={20}/> {isOutOfStock ? 'Unavailable' : 'Add to Cart'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* --- DELETE CONFIRMATION MODAL --- */}
            <AnimatePresence>
                {confirmDelete && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] max-w-sm w-full shadow-2xl border dark:border-gray-800"
                        >
                            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                                <Trash2 size={30} />
                            </div>
                            <h3 className="text-2xl font-black text-center dark:text-white mb-2">Remove from Cart?</h3>
                            <p className="text-gray-500 text-center mb-8">
                                Are you sure you want to remove <span className="font-bold text-gray-900 dark:text-white">"{confirmDelete.name}"</span>?
                            </p>
                            <div className="flex flex-col gap-3">
                                <button 
                                    onClick={() => updateCart(confirmDelete.id, 0, confirmDelete.stock_quantity)}
                                    className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg active:scale-95"
                                >
                                    Yes, Remove it
                                </button>
                                <button 
                                    onClick={() => setConfirmDelete(null)}
                                    className="w-full py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}