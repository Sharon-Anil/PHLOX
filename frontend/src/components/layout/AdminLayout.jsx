import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AdminLayout = () => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
                <div className="p-6">
                    <Link to="/" className="text-2xl font-bold text-red-500 tracking-tighter">PHLOX Admin</Link>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-6">
                    <Link to="/admin" className="block px-4 py-3 bg-gray-800 rounded-xl font-medium text-white">Dashboard</Link>
                    <Link to="/admin/products" className="block px-4 py-3 rounded-xl font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">Products</Link>
                    <Link to="/admin/orders" className="block px-4 py-3 rounded-xl font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">Orders</Link>
                    <Link to="/admin/settings" className="block px-4 py-3 rounded-xl font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">Settings</Link>
                </nav>
                <div className="p-4 border-t border-gray-800">
                    <button className="flex items-center space-x-2 text-gray-400 hover:text-white w-full px-4 py-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 p-8">
                <Outlet />
            </main>
        </div>
    );
};
export default AdminLayout;
