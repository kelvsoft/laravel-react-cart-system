import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiCreditCard, FiAlertCircle, FiX } from 'react-icons/fi';

export default function CartView({ items, onStartShopping }) {
  // NEW: State for the delete confirmation
  const [confirmDelete, setConfirmDelete] = useState(null); 

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const updateQty = (id, n, stock) => {
    if (n < 1) return;
    if (n > stock) {
        alert(`Only ${stock} units available.`);
        return;
    }
    router.post('/cart/update', { product_id: id, quantity: n }, { preserveScroll: true });
  };

  const handleRemove = () => {
    if (!confirmDelete) return;
    
    router.post('/cart/remove', { product_id: confirmDelete.product_id }, { 
        preserveScroll: true,
        onSuccess: () => setConfirmDelete(null) 
    });
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-gray-900 rounded-3xl border dark:border-gray-800">
        <FiShoppingBag size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold mb-4 dark:text-white">Your cart is empty</h2>
        <button onClick={onStartShopping} className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="relative grid lg:grid-cols-3 gap-8">
      {/* 1. Item List */}
      <div className="lg:col-span-2 space-y-4">
        <AnimatePresence>
          {items.map(item => (
            <motion.div 
              key={item.id} 
              layout 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="p-4 bg-white dark:bg-gray-900 rounded-3xl border dark:border-gray-800 flex items-center gap-6 shadow-sm"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                <img 
                   src={item.product.image ? (item.product.image.startsWith('http') ? item.product.image : `/storage/${item.product.image}`) : '/images/placeholder.png'} 
                   className="w-full h-full object-cover" 
                   alt={item.product.name}
                />
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-lg dark:text-white">{item.product.name}</h3>
                <p className="text-blue-600 font-black">₦{Number(item.product.price).toLocaleString()}</p>
                
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-xl">
                    <button onClick={() => updateQty(item.product_id, item.quantity - 1, item.product.stock_quantity)}><FiMinus/></button>
                    <span className="font-bold dark:text-white">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product_id, item.quantity + 1, item.product.stock_quantity)}><FiPlus/></button>
                  </div>
                  
                  {/* TRASH BUTTON: Now sets the confirmation state instead of deleting immediately */}
                  <button 
                    onClick={() => setConfirmDelete(item)} 
                    className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"
                  >
                    <FiTrash2 size={20}/>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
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
                <FiTrash2 size={30} />
              </div>
              <h3 className="text-2xl font-black text-center dark:text-white mb-2">Remove Item?</h3>
              <p className="text-gray-500 text-center mb-8">
                Are you sure you want to remove <span className="font-bold text-gray-900 dark:text-white">"{confirmDelete.product.name}"</span> from your cart?
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleRemove}
                  className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-500/20"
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

      {/* 2. Order Summary */}
      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border dark:border-gray-800 shadow-xl sticky top-8">
          <h2 className="text-2xl font-black mb-6 dark:text-white">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span className="font-bold text-gray-900 dark:text-white">₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Shipping</span>
              <span className="text-green-600 font-bold">Free</span>
            </div>
            <div className="border-t dark:border-gray-800 pt-4 flex justify-between items-center">
              <span className="text-xl font-bold dark:text-white">Total</span>
              <span className="text-3xl font-black text-blue-600">₦{subtotal.toLocaleString()}</span>
            </div>
          </div>

          <button 
            onClick={() => router.post('/checkout')} 
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-3"
          >
            <FiCreditCard size={22}/> Confirm & Pay
          </button>
        </div>
      </div>
    </div>
  );
}