import React from 'react';

const blogPosts = [
    {
        id: 1,
        title: "The Future of Spatial Computing",
        excerpt: "Exploring how devices like Apple Vision Pro are changing the way we interact with reality.",
        date: "March 5, 2024",
        category: "Tech",
        img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "5 Accessories Your Setup Needs",
        excerpt: "From ergonomic mice to RGB lighting, here are the essentials for a modern workspace.",
        date: "March 2, 2024",
        category: "Lifestyle",
        img: "https://images.unsplash.com/photo-1491933382434-50028619b54b?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Audio Quality: Why It Matters",
        excerpt: "A deep dive into high-fidelity sound and why you should invest in premium headphones.",
        date: "Feb 28, 2024",
        category: "Audio",
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Gaming in 2024: Trends to Watch",
        excerpt: "From ray tracing to cloud gaming, the industry is evolving faster than ever.",
        date: "Feb 25, 2024",
        category: "Gaming",
        img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&auto=format&fit=crop"
    }
];

const Blog = () => {
    return (
        <div className="bg-white min-h-screen py-24">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter mb-4">Our Blog</h1>
                    <p className="text-gray-500 font-medium max-w-xl mx-auto">Insights, news, and guides from the intersection of technology and lifestyle.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {blogPosts.map(post => (
                        <article key={post.id} className="group cursor-pointer">
                            <div className="relative overflow-hidden rounded-[32px] mb-6 h-64 bg-gray-100">
                                <img
                                    src={post.img}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">{post.category}</span>
                                </div>
                            </div>
                            <time className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">{post.date}</time>
                            <h2 className="text-xl font-black text-gray-900 mb-3 group-hover:text-red-500 transition-colors leading-tight">{post.title}</h2>
                            <p className="text-gray-500 text-sm font-medium line-clamp-3 leading-relaxed mb-4">{post.excerpt}</p>
                            <span className="text-xs font-black uppercase tracking-widest border-b-2 border-red-500 pb-1">Read More</span>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
