import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-4xl font-black text-gray-900 mb-10 tracking-tight">Your Cart</h1>
                <div className="flex flex-col lg:flex-row gap-16">
                    <div className="flex-1">
                        {/* Cart Item */}
                        <div className="flex items-start md:items-center gap-6 border-b border-gray-100 pb-8 mb-8">
                            <div className="w-32 h-32 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                                <div className="w-20 h-20 bg-gray-200 rounded-full opacity-50 mix-blend-multiply"></div>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-extrabold text-xl text-gray-900 tracking-tight">Premium Cotton Shirt</h3>
                                <p className="text-sm font-medium text-gray-500 mt-1">Size: M &nbsp;|&nbsp; Stitching: Slim Fit</p>
                                <div className="flex flex-col md:flex-row md:items-center gap-4 mt-6">
                                    <div className="flex items-center border-2 border-gray-100 rounded-full w-max bg-gray-50">
                                        <button className="px-4 py-2 text-gray-500 font-bold hover:text-gray-900 transition-colors">-</button>
                                        <span className="px-4 text-sm font-bold text-gray-900">1</span>
                                        <button className="px-4 py-2 text-gray-500 font-bold hover:text-gray-900 transition-colors">+</button>
                                    </div>
                                    <button className="text-sm text-red-500 font-bold hover:underline transition-all">Remove</button>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-2xl text-gray-900">₹2,499</p>
                            </div>
                        </div>
                        <div className="flex items-start md:items-center gap-6 pb-8 border-b border-transparent">
                            <div className="w-32 h-32 bg-gray-50 rounded-2xl flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                                <div className="w-20 h-20 bg-gray-200 rounded-full opacity-50 mix-blend-multiply"></div>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-extrabold text-xl text-gray-900 tracking-tight">Apple Watch Series 6</h3>
                                <p className="text-sm font-medium text-gray-500 mt-1">Color: Midnight Black</p>
                                <div className="flex flex-col md:flex-row md:items-center gap-4 mt-6">
                                    <div className="flex items-center border-2 border-gray-100 rounded-full w-max bg-gray-50">
                                        <button className="px-4 py-2 text-gray-500 font-bold hover:text-gray-900 transition-colors">-</button>
                                        <span className="px-4 text-sm font-bold text-gray-900">1</span>
                                        <button className="px-4 py-2 text-gray-500 font-bold hover:text-gray-900 transition-colors">+</button>
                                    </div>
                                    <button className="text-sm text-red-500 font-bold hover:underline transition-all">Remove</button>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-black text-2xl text-gray-900">₹29,999</p>
                            </div>
                        </div>
                    </div>

                    {/* Summary Sidebar */}
                    <div className="w-full lg:w-[400px]">
                        <div className="bg-gray-50 p-8 rounded-3xl sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 tracking-tight uppercase">Order Summary</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between font-medium text-gray-500 text-sm"><span>Subtotal (2 items)</span><span className="text-gray-900">₹32,498</span></div>
                                <div className="flex justify-between font-medium text-gray-500 text-sm"><span>Shipping</span><span className="text-green-500 uppercase tracking-widest text-xs font-bold pt-1">Free</span></div>
                                <div className="flex justify-between font-medium text-gray-500 text-sm"><span>Tax (GST 18%)</span><span className="text-gray-900">₹5,850</span></div>
                                <div className="pt-6 mt-4 border-t border-gray-200">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-gray-900">Total</span>
                                        <span className="font-black text-3xl text-gray-900">₹38,348</span>
                                    </div>
                                </div>
                            </div>
                            <Link to="/checkout" className="block w-full bg-red-500 text-white text-center py-4 rounded-full font-black tracking-wider uppercase shadow-lg shadow-red-500/30 hover:bg-red-600 transition-colors hover:-translate-y-0.5 transform">
                                Proceed to Checkout
                            </Link>
                            <div className="mt-6 flex justify-center space-x-2">
                                {/* Secure checkout badges */}
                                <span className="text-gray-400 text-sm font-medium flex items-center gap-1"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg> Secure Checkout</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Cart;
