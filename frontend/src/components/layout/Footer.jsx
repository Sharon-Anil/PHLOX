import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white mt-auto py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
                &copy; {new Date().getFullYear()} PHLOX E-Commerce. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
