import React from 'react';
import { Save, Globe, Shield, CreditCard, Bell } from 'lucide-react';

const AdminSettings = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-black text-gray-900 mb-8 uppercase tracking-tight">Admin Settings</h1>

            <div className="space-y-8">
                {/* General Settings */}
                <section className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center">
                            <Globe size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">General Information</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Store Name</label>
                            <input
                                type="text"
                                defaultValue="PHLOX Premium"
                                className="w-full bg-gray-50 border-0 border-b-2 border-gray-200 p-4 rounded-t-xl focus:ring-0 focus:border-red-500 transition-all font-medium"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Support Email</label>
                            <input
                                type="email"
                                defaultValue="support@phlox.com"
                                className="w-full bg-gray-50 border-0 border-b-2 border-gray-200 p-4 rounded-t-xl focus:ring-0 focus:border-red-500 transition-all font-medium"
                            />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-xs font-black text-gray-500 uppercase tracking-widest ml-1">Currency Configuration</label>
                            <select className="w-full bg-gray-50 border-0 border-b-2 border-gray-200 p-4 rounded-t-xl focus:ring-0 focus:border-red-500 transition-all font-medium appearance-none">
                                <option value="INR">Indian Rupee (₹)</option>
                                <option value="USD">US Dollar ($)</option>
                                <option value="EUR">Euro (€)</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* Security Settings */}
                <section className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                            <Shield size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">Security & Access</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div>
                                <p className="font-bold text-gray-900">Two-Factor Authentication</p>
                                <p className="text-sm text-gray-500">Secure your admin account with 2FA</p>
                            </div>
                            <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer shadow-inner">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <div>
                                <p className="font-bold text-gray-900">API Access Logging</p>
                                <p className="text-sm text-gray-500">Keep track of all backend API requests</p>
                            </div>
                            <div className="w-12 h-6 bg-gray-300 rounded-full relative cursor-pointer shadow-inner">
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Save Button */}
                <div className="flex justify-end">
                    <button className="bg-gray-900 text-white px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] hover:bg-red-500 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 shadow-xl">
                        <Save size={20} />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
