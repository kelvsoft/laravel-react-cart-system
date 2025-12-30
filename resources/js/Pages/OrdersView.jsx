import React from 'react';
import { usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle, Clock, Package, RefreshCw, ShoppingBag } from 'lucide-react';

export default function OrdersView({ onStartShopping }) {
    // TASK REQUIREMENT: Get data from Inertia props (Database Persistent)
    // We expect 'orders' to be passed from the Laravel Controller
    const { orders = [] } = usePage().props;

    // Configuration for the status badges (Job context: Simplified to 'Completed')
    const getStatusConfig = (status) => {
        const configs = {
            'Pending': { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock },
            'Completed': { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle },
        };
        return configs[status] || configs['Completed']; 
    };

    const formatCurrency = (amount) => `₦${Number(amount).toLocaleString()}`;

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="mx-auto w-full max-w-[1200px]">
            {/* Header Section */}
            <div className="flex flex-col mb-8 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Package className="w-8 h-8 text-blue-600" />
                        <h1 className="text-3xl font-bold dark:text-white">Order History</h1>
                    </div>
                </div>
                
            </div>

            {/* Orders Container */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-2xl dark:border-gray-700 dark:bg-gray-800 overflow-hidden">
                {orders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Order ID</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {orders.map((order) => {
                                    const { color, icon: StatusIcon } = getStatusConfig(order.status || 'Completed');
                                    return (
                                        <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm font-bold text-gray-900 dark:text-white">#{order.id}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-white">{formatDate(order.created_at)}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-black text-blue-600">{formatCurrency(order.total_price)}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${color}`}>
                                                    <StatusIcon className="w-3 h-3" />
                                                    {order.status || 'Completed'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    /* Empty State - Promotes shopping (The trigger for your Jobs) */
                    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
                        <div className="p-4 mb-4 bg-gray-100 dark:bg-gray-700 rounded-full">
                            <ShoppingBag className="w-12 h-12 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white">No Orders Found</h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-8">
                            Items you purchase will appear here. This history is stored in the database for your account.
                        </p>
                        <button
                            onClick={onStartShopping}
                            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition-all"
                        >
                            Explore Products
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}