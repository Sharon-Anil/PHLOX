import React from 'react';

const AdminOrders = () => {
    return (
        <div>
            <h1 className="text-3xl font-black text-gray-900 mb-8 uppercase tracking-tight">Manage Orders</h1>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 text-gray-500 text-sm font-bold uppercase tracking-wider">
                                <th className="py-4 font-bold">Order ID</th>
                                <th className="py-4 font-bold">Date</th>
                                <th className="py-4 font-bold">Items</th>
                                <th className="py-4 font-bold">Total</th>
                                <th className="py-4 font-bold">Status</th>
                                <th className="py-4 font-bold">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 font-bold text-gray-900">#ORD-{2000 + i}</td>
                                    <td className="py-4 text-gray-600 text-sm">Nov {12 + i}, 2026</td>
                                    <td className="py-4 text-gray-600 text-sm">2 items</td>
                                    <td className="py-4 font-bold text-gray-900">₹15,920</td>
                                    <td className="py-4">
                                        <select className="bg-gray-50 border border-gray-200 text-gray-700 text-xs rounded-lg p-2 font-bold outline-none focus:ring-2 focus:ring-red-500">
                                            <option>Processing</option>
                                            <option>Shipped</option>
                                            <option>Delivered</option>
                                        </select>
                                    </td>
                                    <td className="py-4">
                                        <button className="text-gray-500 hover:text-gray-900 font-bold text-sm underline">View</button>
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
export default AdminOrders;
