import React from 'react';

const Profile = () => {
    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full md:w-64">
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                        <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-500 font-bold text-2xl">
                            JD
                        </div>
                        <h2 className="text-center font-bold text-gray-900 text-lg">John Doe</h2>
                        <p className="text-center text-xs text-gray-500 mb-6 pb-6 border-b border-gray-100">john.doe@example.com</p>
                        <nav className="space-y-2">
                            <a href="#" className="block px-4 py-2 font-bold text-red-500 bg-red-50 rounded-lg">My Orders</a>
                            <a href="#" className="block px-4 py-2 font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">Wishlist</a>
                            <a href="#" className="block px-4 py-2 font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">Account Settings</a>
                            <a href="#" className="block px-4 py-2 font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-4">Logout</a>
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 min-h-[500px]">
                        <h1 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-tight">Order History</h1>

                        {[1, 2].map(order => (
                            <div key={order} className="border border-gray-100 rounded-2xl p-6 mb-6">
                                <div className="flex flex-wrap justify-between items-center mb-4 pb-4 border-b border-gray-50">
                                    <div>
                                        <p className="text-xs text-gray-500 font-bold uppercase mb-1">Order #ORD-2026-{990 + order}</p>
                                        <p className="text-sm font-medium text-gray-900">Placed on Nov {14 + order}, 2026</p>
                                    </div>
                                    <div className="text-right mt-2 sm:mt-0">
                                        <p className="text-xs text-gray-500 font-bold uppercase mb-1">Status</p>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order === 1 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {order === 1 ? 'Delivered' : 'Processing'}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-xl"></div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Premium Cotton Shirt</h4>
                                        <p className="text-xs text-gray-500">Qty: 1 | Size: M</p>
                                    </div>
                                    <div className="ml-auto font-black text-gray-900">$129.00</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Profile;
