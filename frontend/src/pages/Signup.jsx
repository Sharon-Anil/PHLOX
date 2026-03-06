import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

const Signup = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = (e) => {
        e.preventDefault();
        console.log('Signing up...', formData);
        // Simulate signup and redirect
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4 overflow-hidden relative">
            {/* Background Blobs - Different colors for Signup */}
            <div className="absolute top-[-15%] right-[-10%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-3xl opacity-60 animate-blob"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-50 rounded-full blur-3xl opacity-60 animate-blob delay-700"></div>

            <div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl flex flex-col lg:flex-row-reverse overflow-hidden relative z-10 border border-gray-100">
                {/* Left Side (Illustration) - Flipped for Signup */}
                <div className="lg:w-1/2 p-12 flex flex-col items-center justify-center bg-white relative">
                    <div className="absolute top-8 right-8 flex items-center gap-2">
                        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white font-black animate-pulse-subtle">P</div>
                        <span className="text-xl font-black text-gray-900 tracking-tighter uppercase">PHLOX</span>
                    </div>

                    <div className="relative w-full max-w-sm mb-8 animate-float-slow">
                        {/* Organic Shape Backdrop */}
                        <div className="absolute inset-0 bg-blue-100 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-blob opacity-40 delay-500"></div>
                        <img
                            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop"
                            alt="Signup Illustration"
                            className="relative z-10 w-full h-auto rounded-3xl mix-blend-multiply transition-transform hover:scale-105 duration-700"
                        />
                    </div>

                    <div className="text-center relative z-10">
                        <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">Join the Tribe</h2>
                        <p className="text-gray-500 font-medium">Create your account to start shoppping premium.</p>
                    </div>
                </div>

                {/* Right Side (Form) */}
                <div className="lg:w-1/2 bg-[#0a3d31] p-12 lg:p-20 relative flex flex-col justify-center">
                    {/* Wavy Divider */}
                    <div className="absolute top-0 right-0 h-full w-24 bg-[#0a3d31] hidden lg:block" style={{
                        clipPath: 'polygon(0% 0%, 0% 100%, 100% 100%, 60% 50%, 100% 0%)',
                        right: '-23px',
                        zIndex: 5
                    }}></div>

                    <div className="relative z-10">
                        <h1 className="text-4xl font-black text-white mb-8 text-center uppercase tracking-[0.2em]">Sign Up</h1>

                        <form onSubmit={handleSignup} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-green-200 uppercase tracking-widest ml-1">Username</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none">
                                        <div className="w-10 h-10 bg-green-800/50 rounded-full flex items-center justify-center text-green-300 transition-colors group-focus-within:text-white group-focus-within:bg-green-700">
                                            <User size={18} />
                                        </div>
                                    </div>
                                    <input
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="block w-full pl-14 pr-4 py-3 bg-green-900/30 border-b-2 border-green-800 text-white placeholder-green-700 focus:outline-none focus:border-green-400 transition-all text-sm rounded-t-xl"
                                        placeholder="Pick a username"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-green-200 uppercase tracking-widest ml-1">Email</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none">
                                        <div className="w-10 h-10 bg-green-800/50 rounded-full flex items-center justify-center text-green-300 transition-colors group-focus-within:text-white group-focus-within:bg-green-700">
                                            <Mail size={18} />
                                        </div>
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="block w-full pl-14 pr-4 py-3 bg-green-900/30 border-b-2 border-green-800 text-white placeholder-green-700 focus:outline-none focus:border-green-400 transition-all text-sm rounded-t-xl"
                                        placeholder="Email address"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-green-200 uppercase tracking-widest ml-1">Password</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none">
                                        <div className="w-10 h-10 bg-green-800/50 rounded-full flex items-center justify-center text-green-300 transition-colors group-focus-within:text-white group-focus-within:bg-green-700">
                                            <Lock size={18} />
                                        </div>
                                    </div>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="block w-full pl-14 pr-4 py-3 bg-green-900/30 border-b-2 border-green-800 text-white placeholder-green-700 focus:outline-none focus:border-green-400 transition-all text-sm rounded-t-xl"
                                        placeholder="Create password"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-500 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-green-900/40 flex items-center justify-center gap-3 group mt-4"
                            >
                                <ShieldCheck className="w-5 h-5" />
                                Create Account
                            </button>
                        </form>

                        <div className="mt-8 text-center text-green-300">
                            <p className="text-xs font-medium">Already have an account?</p>
                            <Link to="/login" className="text-sm font-black text-white hover:text-green-400 underline underline-offset-4 uppercase tracking-widest mt-2 block transition-colors">Login Here</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
