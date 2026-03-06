import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Checkout = () => {
    const [step, setStep] = useState(1);
    const [isOrdered, setIsOrdered] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        paymentMethod: 'Razorpay'
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        // Simulate API call
        console.log('Placing order with data:', formData);
        setIsOrdered(true);
    };

    if (isOrdered) {
        return (
            <div className="bg-white min-h-screen py-24 flex items-center justify-center">
                <div className="max-w-md w-full px-6 text-center">
                    <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-4">Order Placed!</h1>
                    <p className="text-gray-500 font-medium mb-10 leading-relaxed">Thank you for your purchase, <span className="text-gray-900 font-bold">{formData.firstName}</span>. Your order #PHX-77291 has been received and is being processed.</p>
                    <div className="bg-gray-50 rounded-3xl p-6 mb-10 text-left border border-gray-100">
                        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Shipping To</h3>
                        <p className="text-sm font-bold text-gray-900">{formData.firstName} {formData.lastName}</p>
                        <p className="text-sm text-gray-600">{formData.address}</p>
                        <p className="text-sm text-gray-600">{formData.city}, {formData.state} - {formData.zipCode}</p>
                    </div>
                    <Link to="/" className="inline-block bg-gray-900 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-red-500 transition-all shadow-xl hover:shadow-red-500/20">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-4xl mx-auto px-4">
                <h1 className="text-3xl font-black text-gray-900 mb-8 uppercase tracking-tight text-center">Secure Checkout</h1>

                {/* Progress Steps */}
                <div className="flex justify-center mb-12">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center text-red-600">
                            <span className="w-8 h-8 rounded-full bg-red-600 text-white flex justify-center items-center font-bold text-sm">1</span>
                            <span className="ml-2 font-bold text-sm uppercase">Shipping</span>
                        </div>
                        <div className="w-16 h-1 bg-gray-200 rounded-full"></div>
                        <div className={`flex items-center ${step === 2 ? 'text-red-600' : 'text-gray-400'}`}>
                            <span className={`w-8 h-8 rounded-full flex justify-center items-center font-bold text-sm ${step === 2 ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</span>
                            <span className="ml-2 font-bold text-sm uppercase">Payment</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
                    {step === 1 ? (
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 uppercase tracking-wider">Shipping Details</h2>
                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">First Name</label>
                                        <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl p-4 bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="John" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">Last Name</label>
                                        <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl p-4 bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="Doe" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">Address</label>
                                    <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl p-4 bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="Street Address, Area" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">City</label>
                                        <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl p-4 bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="Kayamkulam" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">State</label>
                                        <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl p-4 bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="Kerala" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-widest">ZIP Code</label>
                                        <input type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} className="w-full border border-gray-200 rounded-xl p-4 bg-gray-50 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="690502" />
                                    </div>
                                </div>
                                <div className="pt-6 text-right">
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        disabled={!formData.firstName || !formData.address}
                                        className="bg-gray-900 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-red-500 transition-all shadow-xl hover:shadow-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Continue to Payment
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 uppercase tracking-wider">Payment Method</h2>
                            <div className="space-y-4">
                                <label className={`flex items-center space-x-3 p-5 border rounded-2xl cursor-pointer transition-all ${formData.paymentMethod === 'Razorpay' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                                    <input type="radio" name="paymentMethod" value="Razorpay" checked={formData.paymentMethod === 'Razorpay'} onChange={handleInputChange} className="text-red-600 focus:ring-red-500 w-5 h-5" />
                                    <div className="flex-1">
                                        <span className="font-black text-gray-900 block uppercase text-sm tracking-tight">Razorpay</span>
                                        <span className="text-xs text-gray-500">Credit/Debit Card, UPI, NetBanking</span>
                                    </div>
                                </label>
                                <label className={`flex items-center space-x-3 p-5 border rounded-2xl cursor-pointer transition-all ${formData.paymentMethod === 'COD' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                                    <input type="radio" name="paymentMethod" value="COD" checked={formData.paymentMethod === 'COD'} onChange={handleInputChange} className="text-red-600 focus:ring-red-500 w-5 h-5" />
                                    <div className="flex-1">
                                        <span className="font-black text-gray-900 block uppercase text-sm tracking-tight">Cash on Delivery</span>
                                        <span className="text-xs text-gray-500">Pay when your order arrives</span>
                                    </div>
                                </label>
                            </div>

                            <div className="mt-8 bg-gray-50 p-8 rounded-[32px] border border-gray-100">
                                <div className="flex justify-between font-black text-gray-900 mb-2 uppercase tracking-tight">
                                    <span>Total Amount</span>
                                    <span className="text-2xl">₹38,348</span>
                                </div>
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest italic">All prices are inclusive of GST.</p>
                                <p className="text-[10px] text-gray-400 mt-4 leading-relaxed">By placing this order, you agree to Phlox's Terms of Service and Privacy Policy.</p>
                            </div>

                            <div className="pt-8 flex justify-between items-center">
                                <button onClick={() => setStep(1)} className="text-xs font-black text-gray-400 hover:text-gray-900 uppercase tracking-widest border-b-2 border-transparent hover:border-gray-900 pb-1 transition-all">Back</button>
                                <button
                                    onClick={handlePlaceOrder}
                                    className="bg-red-500 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-600 shadow-xl shadow-red-500/30 transition-all hover:-translate-y-1 transform"
                                >
                                    Place Order
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Checkout;

