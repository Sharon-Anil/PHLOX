import React, { useState } from 'react';

const Product = () => {
    const [size, setSize] = useState('M');
    const [stitching, setStitching] = useState('Standard');

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row gap-16">
                    <div className="w-full md:w-1/2">
                        <div className="bg-gray-50 rounded-3xl h-[600px] flex items-center justify-center p-8 relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-transparent opacity-20 rounded-3xl"></div>
                            <div className="w-80 h-80 bg-gray-300 rounded-full opacity-50 mix-blend-multiply relative z-10 transition-transform duration-500 hover:scale-105"></div>
                        </div>
                        <div className="flex gap-4 mt-6 justify-center">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-20 h-20 bg-gray-100 rounded-xl cursor-pointer hover:ring-2 hover:ring-red-500 transition-all"></div>
                            ))}
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 flex flex-col justify-center">
                        <p className="text-sm font-bold text-red-500 tracking-wider uppercase mb-2">Clothing Edition</p>
                        <h1 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4 tracking-tight">Tailored Premium Cotton Oxford Shirt</h1>
                        <p className="text-3xl font-extrabold text-gray-900 mb-6">₹ 2,499</p>
                        <p className="text-gray-500 mb-10 leading-relaxed font-medium">Experience the ultimate comfort and style with our customizable premium cotton shirt. Breathable fabric tailored to fit you perfectly.</p>

                        {/* Configurator */}
                        <div className="mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                            <div className="mb-6 flex justify-between items-center">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Size</h3>
                                <button className="text-xs font-medium text-gray-500 underline hover:text-gray-900">View Size Guide</button>
                            </div>
                            <div className="flex flex-wrap gap-3 mb-8">
                                {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSize(s)}
                                        className={`w-14 h-14 rounded-full font-bold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${size === s ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-white text-gray-800 hover:bg-gray-200 border border-gray-200'}`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>

                            <div className="mb-2">
                                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Custom Stitching</h3>
                                <div className="flex flex-col space-y-3">
                                    {['Standard', 'Slim Fit', 'Custom Measurements'].map(type => (
                                        <label key={type} className={`flex items-center space-x-3 p-4 rounded-xl cursor-pointer transition-colors border ${stitching === type ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-white hover:bg-gray-50'}`}>
                                            <input
                                                type="radio"
                                                name="stitching"
                                                value={type}
                                                checked={stitching === type}
                                                onChange={(e) => setStitching(e.target.value)}
                                                className="w-5 h-5 text-red-500 border-gray-300 focus:ring-red-500 cursor-pointer"
                                            />
                                            <span className={`text-sm font-bold ${stitching === type ? 'text-red-900' : 'text-gray-700'}`}>{type}</span>
                                        </label>
                                    ))}
                                </div>
                                {stitching === 'Custom Measurements' && (
                                    <div className="mt-4 p-5 bg-white rounded-xl flex flex-col gap-4 shadow-sm border border-gray-100 animate-fade-in-down">
                                        <p className="text-xs font-medium text-gray-500">Provide exact measurements in CM for a perfect fit.</p>
                                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Chest</label>
                                                <input type="number" className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-3 bg-gray-50" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Shoulder</label>
                                                <input type="number" className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-3 bg-gray-50" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase">Length</label>
                                                <input type="number" className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500 sm:text-sm p-3 bg-gray-50" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button className="flex-1 bg-gray-900 text-white px-8 py-4 rounded-full font-black uppercase tracking-wider hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/30 transition-all">
                                Add to Cart
                            </button>
                            <button className="bg-gray-100 p-4 rounded-full text-gray-900 hover:bg-red-50 hover:text-red-500 transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                            </button>
                        </div>

                        <div className="mt-8 flex items-center gap-4 text-sm font-medium text-gray-500">
                            <span className="flex items-center gap-1"><svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> In Stock</span>
                            <span>•</span>
                            <span>Ready to ship</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;
