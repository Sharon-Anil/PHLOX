import React, { useState } from 'react';

const AdminProducts = () => {
    const [showAdd, setShowAdd] = useState(false);

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Products</h1>
                <button onClick={() => setShowAdd(!showAdd)} className="bg-red-500 text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-red-600 transition-colors">
                    {showAdd ? 'Cancel' : '+ Add Product'}
                </button>
            </div>

            {showAdd && (
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 animate-fade-in-down">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Add New Product</h2>
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Title</label>
                            <input type="text" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-red-500 focus:border-red-500" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-widest">Price (₹)</label>
                            <input type="number" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-red-500 focus:border-red-500" placeholder="e.g. 2499" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Category</label>
                            <select className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-red-500 focus:border-red-500">
                                <option>Electronics</option>
                                <option>Clothing</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Stock</label>
                            <input type="number" className="w-full border-gray-300 rounded-lg p-3 bg-gray-50 focus:ring-red-500 focus:border-red-500" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="checkbox" className="w-5 h-5 text-red-500 rounded border-gray-300 focus:ring-red-500" />
                                <span className="font-bold text-gray-700">Has Custom Stitching / Variations</span>
                            </label>
                        </div>
                        <div className="md:col-span-2 flex justify-end">
                            <button className="bg-gray-900 text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-red-500 transition-colors">Save Product</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Products Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 text-gray-500 text-sm font-bold uppercase tracking-wider">
                                <th className="py-4 font-bold">Product</th>
                                <th className="py-4 font-bold">Category</th>
                                <th className="py-4 font-bold">Price</th>
                                <th className="py-4 font-bold">Stock</th>
                                <th className="py-4 font-bold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[1, 2, 3, 4, 5].map(i => (
                                <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 font-medium text-gray-900 flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gray-100 rounded-lg"></div>
                                        <span>Premium Product {i}</span>
                                    </td>
                                    <td className="py-4 text-gray-600">Electronics</td>
                                    <td className="py-4 font-bold text-gray-900">₹{(7999 + i * 1000).toLocaleString('en-IN')}</td>
                                    <td className="py-4 text-gray-600">24</td>
                                    <td className="py-4">
                                        <button className="text-blue-500 hover:text-blue-700 mr-3 font-medium">Edit</button>
                                        <button className="text-red-500 hover:text-red-700 font-medium">Delete</button>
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
export default AdminProducts;
