import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        console.log('Logging in...', credentials);
        // Simulate login and redirect
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4 overflow-hidden relative">
            {/* Background Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-50 rounded-full blur-3xl opacity-60 animate-blob"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-3xl opacity-60 animate-blob delay-1000"></div>

            <div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl flex flex-col lg:flex-row overflow-hidden relative z-10 border border-gray-100">
                {/* Left Side: Illustration */}
                <div className="lg:w-1/2 p-12 flex flex-col items-center justify-center bg-white relative">
                    <div className="absolute top-8 left-8 flex items-center gap-2">
                        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white font-black animate-pulse-subtle">P</div>
                        <span className="text-xl font-black text-gray-900 tracking-tighter uppercase">PHLOX</span>
                    </div>

                    <div className="relative w-full max-w-sm mb-8 animate-float-slow">
                        {/* Organic Shape Backdrop */}
                        <div className="absolute inset-0 bg-green-100 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-blob opacity-40"></div>
                        <img
                            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop"
                            alt="Shopping Illustration"
                            className="relative z-10 w-full h-auto rounded-3xl mix-blend-multiply transition-transform hover:scale-105 duration-700"
                        />
                    </div>

                    <div className="text-center relative z-10">
                        <h2 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight">Welcome Back!</h2>
                        <p className="text-gray-500 font-medium">Your premium shopping destination awaits.</p>
                    </div>
                </div>

                {/* Right Side: Login Form with Wavy Divider */}
                <div className="lg:w-1/2 bg-[#0a3d31] p-12 lg:p-20 relative flex flex-col justify-center">
                    {/* Wavy Divider (Mobile bottom, Desktop left) */}
                    <div className="absolute top-0 left-0 h-full w-24 bg-[#0a3d31] hidden lg:block" style={{
                        clipPath: 'polygon(100% 0, 100% 100%, 0% 100%, 40% 50%, 0% 0%)',
                        left: '-23px'
                    }}></div>

                    <div className="relative z-10">
                        <h1 className="text-4xl font-black text-white mb-10 text-center uppercase tracking-[0.2em]">Login</h1>

                        <form onSubmit={handleLogin} className="space-y-8">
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
                                        value={credentials.username}
                                        onChange={handleChange}
                                        className="block w-full pl-14 pr-4 py-4 bg-green-900/30 border-b-2 border-green-800 text-white placeholder-green-700 focus:outline-none focus:border-green-400 transition-all text-sm rounded-t-xl"
                                        placeholder="Enter your username"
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
                                        value={credentials.password}
                                        onChange={handleChange}
                                        className="block w-full pl-14 pr-4 py-4 bg-green-900/30 border-b-2 border-green-800 text-white placeholder-green-700 focus:outline-none focus:border-green-400 transition-all text-sm rounded-t-xl"
                                        placeholder="Enter your password"
                                        required
                                    />
                                </div>
                                <div className="text-right">
                                    <button type="button" className="text-[10px] font-black text-green-400 uppercase tracking-widest hover:text-white transition-colors">Forgot Password?</button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-green-700/40 hover:bg-green-600 text-white font-black py-4 rounded-xl uppercase tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] border border-green-600/50 shadow-xl shadow-green-900/40 flex items-center justify-center gap-3 group"
                            >
                                Login
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </button>
                        </form>

                        <div className="mt-12 text-center text-green-300">
                            <p className="text-xs font-medium">Don't have an account?</p>
                            <Link to="/signup" className="text-sm font-black text-white hover:text-green-400 underline underline-offset-4 uppercase tracking-widest mt-2 block transition-colors">Create Account</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
