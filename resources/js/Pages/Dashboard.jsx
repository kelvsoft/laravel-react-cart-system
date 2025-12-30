import { Head, router, usePage } from '@inertiajs/react';
import {
    CheckCircle,
    LogOut,
    Menu,
    Package,
    ShoppingBag,
    Store,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import CartView from './CartView';
import OrdersView from './OrdersView';
import ProductsView from './ProductsView';
import ThemeToggle from './ThemeToggle';

export default function Dashboard({ auth, products, cartItems }) {
    const [activeTab, setActiveTab] = useState('products');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [notification, setNotification] = useState(null);
    const { props } = usePage();
    const flash = props.flash || {};
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);

    // If a success message arrives, switch to 'orders' tab automatically
    useEffect(() => {
        if (flash.success) {
            setActiveTab('orders');
            setShowSuccessAlert(true);

            //Set timer to hide the alert after 10 seconds
            const timer = setTimeout(() => {
                setShowSuccessAlert(false);
            }, 10000);
            // Clean up timer if component re-renders
            return () => clearTimeout(timer);
        }
    }, [flash.success]);

    const navItems = [
        { label: 'Products', icon: Store, key: 'products' },
        { label: 'My Cart', icon: ShoppingBag, key: 'cart' },
        { label: 'My Orders', icon: Package, key: 'orders' },
    ];

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleLogout = () => router.post('/logout');

    const renderContent = () => {
        switch (activeTab) {
            case 'products':
                return (
                    <ProductsView products={products} cartItems={cartItems} onNotify={showNotification} />
                );
            case 'cart':
                return (
                    <CartView
                        items={cartItems}
                        onStartShopping={() => setActiveTab('products')}
                    />
                );
            case 'orders':
                return (
                    <OrdersView
                        onStartShopping={() => setActiveTab('products')}
                    />
                );
            default:
                return (
                    <ProductsView products={products} cartItems={cartItems} onNotify={showNotification} />
                );
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-950 dark:text-white">
            <Head title="TrustShop Dashboard" />

            {notification && (
                <div className="fixed top-4 right-4 z-[100] flex animate-bounce items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-white shadow-2xl">
                    <CheckCircle size={20} />
                    <span className="font-bold">{notification}</span>
                </div>
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-white transition-transform md:relative md:translate-x-0 dark:border-gray-800 dark:bg-gray-900 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="flex h-full flex-col p-6">
                    <div className="mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-blue-600 p-2 text-white">
                                <Store size={20} />
                            </div>
                            <h1 className="text-xl font-bold">TrustShop</h1>
                        </div>
                        <ThemeToggle />
                    </div>

                    <nav className="flex-1 space-y-2">
                        {navItems.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => {
                                    setActiveTab(item.key);
                                    setIsSidebarOpen(false);
                                    showNotification(`Viewing ${item.label}`);
                                }}
                                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-all ${activeTab === item.key ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}
                            >
                                <item.icon size={20} />
                                <span className="font-semibold">
                                    {item.label}
                                </span>
                                {item.key === 'cart' &&
                                    cartItems?.length > 0 && (
                                        <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                                            {cartItems.length}
                                        </span>
                                    )}
                            </button>
                        ))}
                    </nav>

                    <div className="border-t pt-6 dark:border-gray-800">
                        <div className="mb-4 flex items-center gap-3 truncate px-4 text-md font-bold">
                            {/* i use the ?. (optional chaining) to prevent crashes */}
                            {auth?.user ? auth.user.name : 'Guest User'}
                        </div>
                        <button
                            onClick={() => setShowLogoutModal(true)}
                            className="hover:bg-gray-100 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-600 transition-all dark:hover:bg-gray-800"
                        >
                           <div className='flex gap-2'>
                             <LogOut size={20} />{' '}
                            <span className="font-semibold">Logout</span>
                           </div>
                        </button>
                    </div>
                </div>
            </aside>

            <div className="flex flex-1 flex-col overflow-hidden">
                <header className="flex items-center justify-between border-b bg-white p-4 md:hidden dark:border-gray-800 dark:bg-gray-900">
                    <button onClick={() => setIsSidebarOpen(true)}>
                        <Menu size={24} />
                    </button>
                    <h2 className="font-bold capitalize">{activeTab}</h2>
                    <div className="w-6" />
                </header>
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {/* Use showSuccessAlert here instead of flash.success */}
                    {showSuccessAlert && flash.success && (
                        <div className="mb-6 flex animate-in items-center justify-between gap-3 rounded-2xl border border-green-200 bg-green-100 p-4 text-green-700 duration-500 fade-in slide-in-from-top-4 dark:border-green-800 dark:bg-green-900/30 dark:text-green-400">
                            <div className="flex items-center gap-3">
                                <CheckCircle size={20} />
                                <span className="font-bold">
                                    {flash.success}
                                </span>
                            </div>
                            {/* Added a close button */}
                            <button
                                onClick={() => setShowSuccessAlert(false)}
                                className="hover:opacity-70"
                            >
                                <LogOut size={16} className="rotate-45" />
                            </button>
                        </div>
                    )}

                    {renderContent()}
                </main>
            </div>

            {showLogoutModal && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800">
                        <h3 className="mb-4 text-xl font-bold">Logout?</h3>
                        <div className="flex gap-3">
                            <button
                                onClick={handleLogout}
                                className="flex-1 rounded-xl bg-red-500 py-3 font-bold text-white"
                            >
                                Logout
                            </button>
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="flex-1 rounded-xl bg-gray-100 py-3 font-bold dark:bg-gray-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
