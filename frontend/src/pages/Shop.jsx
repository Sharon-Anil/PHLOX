import React from 'react';
import { Link } from 'react-router-dom';

const products = [
    { id: 1, title: 'Premium Wireless Earbuds', price: 7999, oldPrice: 12999, category: 'Electronics', img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=400&auto=format&fit=crop', sale: true },
    { id: 2, title: 'Cotton Slim Fit Shirt', price: 2499, category: 'Clothing', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=400&auto=format&fit=crop' },
    { id: 3, title: 'iPhone 15 Pro Case', price: 3999, category: 'Mobiles', img: 'https://images.unsplash.com/photo-1603313011101-31c7365f57b7?q=80&w=400&auto=format&fit=crop' },
    { id: 4, title: 'Smart Fitness Tracker', price: 5499, oldPrice: 8999, category: 'Wearables', img: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?q=80&w=400&auto=format&fit=crop', sale: true },
    { id: 5, title: 'Mechanical Keyboard', price: 9999, category: 'Electronics', img: '/images/keyboard_product.png' },
    { id: 6, title: 'Ergonomic Gaming Mouse', price: 4799, category: 'Electronics', img: '/images/mouse_product.png' },
    { id: 7, title: 'Noise Cancelling Headphones', price: 21999, category: 'Electronics', img: '/images/headphone_hero.png' },
    { id: 8, title: 'Leather Designer Wallet', price: 1899, category: 'Clothing', img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=400&auto=format&fit=crop' },
    { id: 9, title: 'Ultra-HD Smart TV', price: 54999, category: 'Electronics', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=400&auto=format&fit=crop' }
];

const Shop = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="bg-gray-50 py-8 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tight">Shop All</h1>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
                <aside className="w-full md:w-64 flex-shrink-0">
                    <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-900">Categories</h2>
                    <ul className="space-y-3 mb-10 text-gray-600 font-medium">
                        <li><label className="flex items-center cursor-pointer hover:text-red-500 transition-colors"><input type="checkbox" className="mr-3 w-4 h-4 accent-red-500 rounded border-gray-300 text-red-500 focus:ring-red-500" /> Electronics</label></li>
                        <li><label className="flex items-center cursor-pointer hover:text-red-500 transition-colors"><input type="checkbox" className="mr-3 w-4 h-4 accent-red-500 rounded border-gray-300 text-red-500 focus:ring-red-500" /> Clothing</label></li>
                        <li><label className="flex items-center cursor-pointer hover:text-red-500 transition-colors"><input type="checkbox" className="mr-3 w-4 h-4 accent-red-500 rounded border-gray-300 text-red-500 focus:ring-red-500" /> Mobiles</label></li>
                        <li><label className="flex items-center cursor-pointer hover:text-red-500 transition-colors"><input type="checkbox" className="mr-3 w-4 h-4 accent-red-500 rounded border-gray-300 text-red-500 focus:ring-red-500" /> Wearables</label></li>
                    </ul>
                    <h2 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-900">Price Range</h2>
                    <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500" min="0" max="100000" />
                    <div className="flex justify-between text-xs text-gray-500 mt-2 font-medium">
                        <span>₹0</span>
                        <span>₹1,00,000+</span>
                    </div>
                </aside>

                <div className="flex-1">
                    <div className="flex justify-between items-center mb-8 bg-gray-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-gray-500">Showing 1-6 of 24 results</p>
                        <select className="bg-transparent border-gray-300 text-gray-700 font-medium rounded-md text-sm p-2 outline-none cursor-pointer hover:bg-gray-100 transition-colors">
                            <option>Sort by Latest</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map(product => (
                            <Link to={`/product/${product.id}`} key={product.id} className="group cursor-pointer block">
                                <div className="bg-gray-100 rounded-3xl h-72 mb-4 relative flex items-center justify-center p-4 transition-all group-hover:bg-gray-200 group-hover:shadow-sm overflow-hidden">
                                    {product.sale && <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">SALE</span>}
                                    <img src={product.img} alt={product.title} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h4 className="font-bold text-gray-800 tracking-tight">{product.title}</h4>
                                <div className="flex items-center mt-1 space-x-2">
                                    <p className="text-lg font-black text-gray-900">₹ {product.price.toLocaleString('en-IN')}</p>
                                    {product.oldPrice && <p className="text-sm font-medium text-gray-400 line-through">₹ {product.oldPrice.toLocaleString('en-IN')}</p>}
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-12 flex justify-center">
                        <button className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-900 hover:text-white transition-colors">
                            Load More
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Shop;
