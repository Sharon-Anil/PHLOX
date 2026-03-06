import React from 'react';

const Contact = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter mb-4">Contact Us</h1>
                    <p className="text-gray-500 font-medium max-w-xl mx-auto">Have a question or feedback? We'd love to hear from you. Reach out to our team below.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 md:p-12 rounded-[48px] border border-gray-100 shadow-sm">
                        <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tight">Send a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Full Name</label>
                                    <input type="text" className="w-full bg-white border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Email Address</label>
                                    <input type="email" className="w-full bg-white border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Subject</label>
                                <input type="text" className="w-full bg-white border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-red-500 outline-none transition-all" placeholder="How can we help?" />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Message</label>
                                <textarea rows="5" className="w-full bg-white border border-gray-200 rounded-2xl p-4 focus:ring-2 focus:ring-red-500 outline-none transition-all resize-none" placeholder="Your message here..."></textarea>
                            </div>
                            <button className="w-full bg-gray-900 text-white font-black uppercase tracking-widest py-5 rounded-2xl hover:bg-red-500 shadow-lg shadow-red-500/20 transition-all hover:-translate-y-1 transform">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col justify-center">
                        <div className="space-y-12">
                            <div className="flex items-start gap-6">
                                <div className="w-14 h-14 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Email Us</h3>
                                    <p className="text-xl font-bold text-gray-900">support@phlox.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-14 h-14 bg-blue-100 text-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Call Us</h3>
                                    <p className="text-xl font-bold text-gray-900">+91 80755 75472</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6">
                                <div className="w-14 h-14 bg-green-100 text-green-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Visit Us</h3>
                                    <p className="text-xl font-bold text-gray-900 leading-relaxed">5GF2+XXG, SH 6, Kayamkulam,<br />Kerala 690502, India</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
