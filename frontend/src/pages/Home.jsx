import React, { useState, useEffect } from 'react';

const heroSlides = [
    {
        id: 1,
        subtitle: 'Beats Solo',
        title: 'Wireless',
        titleWatermark: 'BEATS',
        description: 'Experience pure sound with noise cancellation and 40 hours of battery life.',
        accentColor: '#ff4d4d',
        bgColor: 'bg-[#fff5f5]',
        img: '/images/headphone_hero.png',
        features: ['Active Noise Cancelling', '40H Battery', 'Fast Fuel']
    },
    {
        id: 2,
        subtitle: 'Sony PS5',
        title: 'Gaming',
        titleWatermark: 'SONY',
        description: 'Play Has No Limits. Experience lightning-fast loading and breathtaking immersion.',
        accentColor: '#4d7cff',
        bgColor: 'bg-[#f5f7ff]',
        img: '/images/console_hero.png',
        features: ['Ultra-High Speed SSD', 'Ray Tracing', '4K-TV Gaming']
    },
    {
        id: 3,
        subtitle: 'Apple Vision',
        title: 'Spatial',
        titleWatermark: 'VISION',
        description: 'Welcome to the era of spatial computing. Blend digital content with your physical space.',
        accentColor: '#a855f7',
        bgColor: 'bg-[#faf5ff]',
        img: '/images/vr_hero.png',
        features: ['Dual-Micro-OLED', 'Spatial Audio', 'Eye Tracking']
    }
];

const bestSellers = [
    { id: 1, title: 'Premium Smartwatch', price: 15999, img: '/images/smartwatch_product.png' },
    { id: 2, title: 'RGB Mechanical Keyboard', price: 8499, img: '/images/keyboard_product.png' },
    { id: 3, title: 'Ergonomic Gaming Mouse', price: 4299, img: '/images/mouse_product.png' },
    { id: 4, title: 'Portable Bluetooth Speaker', price: 9999, img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=400&auto=format&fit=crop' },
    { id: 5, title: 'Noise Cancelling Headphones', price: 24999, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop' },
    { id: 6, title: 'Ultra-Wide Gaming Monitor', price: 34999, img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=400&auto=format&fit=crop' },
    { id: 7, title: 'Professional DSLR Camera', price: 65999, img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400&auto=format&fit=crop' },
    { id: 8, title: 'Minimalist Smartphone', price: 49999, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop' }
];

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // 5 seconds interval
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="bg-white">
            {/* "Phlox-Ultra" Hero Slider Section */}
            <section className="relative mt-6 mx-4 rounded-[48px] overflow-hidden h-[800px] md:h-[700px] shadow-2xl transition-colors duration-1000" style={{ backgroundColor: heroSlides[currentSlide].accentColor + '10' }}>

                {/* Background Dynamic Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className={`absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full blur-[120px] transition-all duration-1000 opacity-30`} style={{ backgroundColor: heroSlides[currentSlide].accentColor }}></div>
                    <div className="absolute top-1/2 left-[-10%] w-[120%] h-[300px] bg-white transform -rotate-6 transition-all duration-1000"></div>
                </div>

                {heroSlides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 px-8 md:px-20 lg:px-32 flex flex-col md:flex-row items-center justify-between transition-all duration-1000 ${currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
                    >
                        {/* 1. Large Clip-in Background Accent */}
                        <div className={`absolute top-0 right-0 w-[45%] h-full hidden md:block transition-all duration-1000 ${currentSlide === index ? 'animate-clip-in-left' : ''}`} style={{ backgroundColor: slide.accentColor + '15' }}></div>

                        {/* 2. Watermark Text */}
                        <div className={`absolute left-[-5%] top-1/2 -translate-y-1/2 rotate-[-90deg] text-[150px] md:text-[250px] font-black text-black/[0.03] select-none pointer-events-none transition-all duration-1000 ${currentSlide === index ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
                            {slide.titleWatermark}
                        </div>

                        {/* 3. Content Left */}
                        <div className="w-full md:w-[45%] z-20 flex flex-col justify-center text-center md:text-left pt-12 md:pt-0">
                            <div className={`${currentSlide === index ? 'animate-reveal-right' : 'opacity-0'}`}>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-6 border border-black/5">
                                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: slide.accentColor }}></span>
                                    <span className="text-black font-bold tracking-[0.2em] uppercase text-[10px]">{slide.subtitle}</span>
                                </div>
                            </div>

                            <h1 className={`text-6xl md:text-8xl lg:text-[120px] font-black text-black leading-[0.9] mb-8 tracking-tighter ${currentSlide === index ? 'animate-reveal-up delay-100' : 'opacity-0'}`}>
                                {slide.title}
                            </h1>

                            <div className={`${currentSlide === index ? 'animate-reveal-up delay-300' : 'opacity-0'}`}>
                                <p className="text-gray-500 text-sm md:text-lg max-w-md mb-10 leading-relaxed font-medium">
                                    {slide.description}
                                </p>

                                <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-10">
                                    {slide.features.map((f, i) => (
                                        <span key={i} className="px-4 py-2 bg-black/5 backdrop-blur-sm rounded-lg text-[10px] font-bold text-black border border-black/5">
                                            {f}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-center md:justify-start gap-6">
                                    <button
                                        className="px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs text-white shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
                                        style={{ backgroundColor: slide.accentColor, boxShadow: `0 20px 40px ${slide.accentColor}30` }}
                                    >
                                        Buy Now
                                    </button>
                                    <button className="group flex items-center gap-3 text-black font-black uppercase tracking-widest text-xs hover:text-gray-600 transition-colors">
                                        View Details
                                        <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 4. Product Image Right */}
                        <div className={`w-full md:w-[50%] h-full flex items-center justify-center relative z-20 ${currentSlide === index ? 'animate-reveal-up delay-500' : 'opacity-0 translate-y-10'}`}>
                            <div className="relative w-full max-w-[400px] md:max-w-[550px] lg:max-w-[700px] animate-float">
                                {/* Ambient Shadow/Glow */}
                                <div className="absolute inset-0 blur-[100px] opacity-20 rounded-full" style={{ backgroundColor: slide.accentColor }}></div>
                                <img
                                    src={slide.img}
                                    alt={slide.title}
                                    className="w-full h-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.15)] filter saturate-[1.1]"
                                />
                            </div>
                        </div>
                    </div>
                ))}

                {/* Vertical Progress Bar & Thumbnails */}
                <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-8">
                    <div className="flex flex-col gap-4">
                        {heroSlides.map((slide, index) => (
                            <button
                                key={slide.id}
                                onClick={() => setCurrentSlide(index)}
                                className={`group relative w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all duration-500 bg-white ${currentSlide === index ? 'scale-110 shadow-xl' : 'scale-90 opacity-40 hover:opacity-100 hover:scale-100'}`}
                                style={{ borderColor: currentSlide === index ? slide.accentColor : 'transparent' }}
                            >
                                <img src={slide.img} alt={slide.title} className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-110" />
                                {currentSlide === index && (
                                    <div className="absolute inset-0 bg-black/5 animate-pulse"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="h-32 w-[2px] bg-black/5 relative overflow-hidden rounded-full">
                        <div
                            className="absolute top-0 left-0 w-full transition-all duration-1000"
                            style={{
                                height: `${((currentSlide + 1) / heroSlides.length) * 100}%`,
                                backgroundColor: heroSlides[currentSlide].accentColor
                            }}
                        ></div>
                    </div>
                </div>

                {/* Slide Counter */}
                <div className="absolute bottom-12 left-8 md:left-20 lg:left-32 flex items-baseline gap-4 z-40">
                    <span className="text-4xl font-black text-black">0{currentSlide + 1}</span>
                    <span className="text-sm font-bold text-gray-300 uppercase tracking-widest">/ 0{heroSlides.length}</span>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="col-span-1 bg-gray-900 rounded-2xl p-6 text-white relative overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
                        <p className="opacity-80 mb-1 text-sm">Enjoy</p>
                        <h3 className="text-2xl font-bold mb-1">With</h3>
                        <h2 className="text-4xl font-extrabold text-white text-opacity-10 uppercase absolute tracking-tighter left-2 top-20 select-none">Earphone</h2>
                        <button className="mt-12 bg-red-500 text-white px-6 py-2 rounded-full text-xs font-bold z-10 relative">Browse</button>
                    </div>
                    <div className="col-span-1 bg-yellow-400 rounded-2xl p-6 relative overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
                        <p className="opacity-80 mb-1 text-sm font-medium text-yellow-900">New</p>
                        <h3 className="text-2xl font-bold mb-1 text-yellow-900">Wearable</h3>
                        <h2 className="text-4xl font-extrabold text-white text-opacity-40 uppercase absolute tracking-tighter left-2 top-20 select-none">Gadget</h2>
                        <button className="mt-12 bg-white text-yellow-500 px-6 py-2 rounded-full text-xs font-bold z-10 relative">Browse</button>
                    </div>
                    <div className="col-span-1 md:col-span-2 bg-red-500 rounded-2xl p-6 text-white relative overflow-hidden flex flex-col justify-center hover:scale-[1.02] transition-transform cursor-pointer">
                        <div className="z-10">
                            <p className="opacity-80 mb-1 text-sm">Trend</p>
                            <h3 className="text-3xl font-bold mb-1">Devices</h3>
                            <h2 className="text-6xl font-extrabold text-white text-opacity-20 uppercase tracking-tighter select-none">Laptop</h2>
                            <button className="mt-4 bg-white text-red-500 px-8 py-2 rounded-full text-xs font-bold w-max relative">Browse</button>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
                    <div className="col-span-1 md:col-span-2 bg-gray-100 rounded-2xl p-6 text-gray-900 relative overflow-hidden flex flex-col justify-center hover:scale-[1.02] transition-transform cursor-pointer">
                        <div className="z-10">
                            <p className="opacity-60 mb-1 text-sm font-medium">Best</p>
                            <h3 className="text-3xl font-bold mb-1">Gaming</h3>
                            <h2 className="text-6xl font-extrabold text-white text-opacity-80 uppercase tracking-tighter select-none">Console</h2>
                            <button className="mt-4 bg-red-500 text-white px-8 py-2 rounded-full text-xs font-bold w-max relative">Browse</button>
                        </div>
                    </div>
                    <div className="col-span-1 bg-green-500 rounded-2xl p-6 text-white relative overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
                        <p className="opacity-80 mb-1 text-sm">Play</p>
                        <h3 className="text-2xl font-bold mb-1">Game</h3>
                        <h2 className="text-4xl font-extrabold text-white text-opacity-30 uppercase absolute tracking-tighter left-2 top-20 select-none">Oculus</h2>
                        <button className="mt-12 bg-white text-green-500 px-6 py-2 rounded-full text-xs font-bold z-10 relative">Browse</button>
                    </div>
                    <div className="col-span-1 bg-blue-600 rounded-2xl p-6 text-white relative overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer">
                        <p className="opacity-80 mb-1 text-sm">New</p>
                        <h3 className="text-2xl font-bold mb-1">Amazon</h3>
                        <h2 className="text-4xl font-extrabold text-white text-opacity-20 uppercase absolute tracking-tighter left-2 top-20 select-none">Speaker</h2>
                        <button className="mt-12 bg-white text-blue-600 px-6 py-2 rounded-full text-xs font-bold z-10 relative">Browse</button>
                    </div>
                </div>
            </section>

            {/* Features Bar */}
            <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-wrap items-center justify-between text-center gap-4 bg-white">
                    <div className="flex items-center space-x-4">
                        <span className="text-3xl text-red-500">🚚</span>
                        <div className="text-left">
                            <h4 className="font-bold text-sm text-gray-900">Free Shipping</h4>
                            <p className="text-xs text-gray-500">Free Shipping On All Order</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-3xl text-red-500">🛡️</span>
                        <div className="text-left">
                            <h4 className="font-bold text-sm text-gray-900">Money Guarantee</h4>
                            <p className="text-xs text-gray-500">30 Day Money Back</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-3xl text-red-500">🎧</span>
                        <div className="text-left">
                            <h4 className="font-bold text-sm text-gray-900">Online Support 24/7</h4>
                            <p className="text-xs text-gray-500">Technical Support 24/7</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-3xl text-red-500">💳</span>
                        <div className="text-left">
                            <h4 className="font-bold text-sm text-gray-900">Secure Payment</h4>
                            <p className="text-xs text-gray-500">All Cards Accepted</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promotional Banner */}
            <section className="bg-red-600 rounded-3xl mx-4 p-8 md:p-16 text-white flex flex-col md:flex-row justify-between items-center relative overflow-hidden my-12">
                <div className="z-10 w-full md:w-1/2">
                    <p className="text-sm mb-2 font-medium opacity-90">20% OFF</p>
                    <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.9] tracking-tighter">Fine<br />Smiles</h2>
                    <p className="text-sm mt-4 opacity-80 font-medium">15 Nov To 7 Dec</p>
                </div>
                <div className="z-10 w-full md:w-1/2 text-left md:text-right mt-8 md:mt-0 max-w-sm ml-auto">
                    <p className="text-sm mb-2 font-medium opacity-90">Beats Solo Air</p>
                    <h3 className="text-3xl lg:text-4xl font-bold mb-4">Summer Sale</h3>
                    <p className="text-sm opacity-80 mb-8 max-w-[280px] ml-auto">Company that's grown from 270 to 480 employees in the last 12 months.</p>
                    <button className="bg-white text-red-600 px-8 py-3 rounded-full text-sm font-bold shadow-lg hover:bg-gray-100 transition-colors">Shop</button>
                </div>
            </section>

            {/* Best Sellers */}
            <section className="max-w-7xl mx-auto px-4 py-16 text-center">
                <h2 className="text-4xl font-extrabold text-gray-900 mb-2">Best Seller Products</h2>
                <p className="text-gray-500 mb-12 text-sm">Explore our finest and most popular gadgets.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {bestSellers.map(product => (
                        <div key={product.id} className="text-left group cursor-pointer">
                            <div className="bg-gray-100 rounded-2xl h-64 mb-4 relative flex items-center justify-center p-4 overflow-hidden transition-all group-hover:bg-gray-200">
                                <img src={product.img} alt={product.title} className="w-full h-full object-contain mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <h4 className="font-bold text-gray-800">{product.title}</h4>
                            <p className="text-lg font-extrabold text-gray-900">₹ {product.price.toLocaleString('en-IN')}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
