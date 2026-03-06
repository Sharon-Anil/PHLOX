import React from 'react';

const About = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                    alt="Our Team"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-4">Our Story</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">Redefining the digital shopping experience with innovation and passion.</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="max-w-7xl mx-auto px-4 py-24">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl font-black text-gray-900 mb-6 uppercase tracking-tight">Who We Are</h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6 font-medium">
                            Founded in 2024, PHLOX started with a simple vision: to bring the most innovative and high-quality electronic gadgets to tech enthusiasts across the globe. What began as a small passion project has evolved into a leading e-commerce platform recognized for its curated selection and premium user experience.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed font-medium">
                            We believe that technology should be accessible, aesthetic, and life-enhancing. That's why we meticulously handpick every product in our catalog, ensuring they meet our rigorous standards for design, performance, and durability.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                        <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop" alt="Tech" className="rounded-3xl shadow-lg" />
                        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=400&auto=format&fit=crop" alt="Team" className="rounded-3xl shadow-lg mt-8" />
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="bg-gray-50 py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-black text-gray-900 mb-16 uppercase tracking-tight text-center">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="p-8 bg-white rounded-[32px] shadow-sm border border-gray-100 hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            </div>
                            <h3 className="text-xl font-extrabold text-gray-900 mb-4 uppercase">Innovation</h3>
                            <p className="text-gray-500 font-medium">Directing our passion towards cutting-edge technology and future-ready solutions.</p>
                        </div>
                        <div className="p-8 bg-white rounded-[32px] shadow-sm border border-gray-100 hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 bg-blue-100 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                            </div>
                            <h3 className="text-xl font-extrabold text-gray-900 mb-4 uppercase">Quality</h3>
                            <p className="text-gray-500 font-medium">Uncompromising standards for every product that enters our curated collection.</p>
                        </div>
                        <div className="p-8 bg-white rounded-[32px] shadow-sm border border-gray-100 hover:scale-105 transition-transform duration-300">
                            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                            </div>
                            <h3 className="text-xl font-extrabold text-gray-900 mb-4 uppercase">Community</h3>
                            <p className="text-gray-500 font-medium">Building lasting relationships with our customers and fostering a tech-loving tribe.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
