import React from 'react';

const AdminDashboard = () => {
    return (
        <div>
            <h1 className="text-3xl font-black text-gray-900 mb-8 uppercase tracking-tight">Overview</h1>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Total Sales</p>
                        <h3 className="text-3xl font-black text-gray-900">₹1,96,000</h3>
                    </div>
                    <div className="w-16 h-16 bg-red-50 text-red-500 rounded-2xl flex justify-center items-center text-2xl font-bold">+12%</div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Active Orders</p>
                        <h3 className="text-3xl font-black text-gray-900">142</h3>
                    </div>
                    <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex justify-center items-center text-2xl font-bold">5</div>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Total Products</p>
                        <h3 className="text-3xl font-black text-gray-900">89</h3>
                    </div>
                    <div className="w-16 h-16 bg-green-50 text-green-500 rounded-2xl flex justify-center items-center text-2xl font-bold">+3</div>
                </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
                    <button className="text-red-500 text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 text-gray-500 text-sm font-bold uppercase tracking-wider">
                                <th className="py-4 font-bold">Order ID</th>
                                <th className="py-4 font-bold">Customer</th>
                                <th className="py-4 font-bold">Date</th>
                                <th className="py-4 font-bold">Total</th>
                                <th className="py-4 font-bold">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4].map(i => (
                                <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 font-medium text-gray-900">#ORD-{900 + i}</td>
                                    <td className="py-4 text-gray-600">Jane Smith</td>
                                    <td className="py-4 text-gray-500 text-sm">Nov {10 + i}, 2026</td>
                                    <td className="py-4 font-bold text-gray-900">₹31,920</td>
                                    <td className="py-4">
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase">Paid</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;
