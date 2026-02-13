import React from 'react';
import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8 xl:col-span-1">
                        <Link to="/" className="flex items-center">
                            <Leaf className="h-8 w-8 text-primary" />
                            <span className="ml-2 text-2xl font-serif font-bold text-gray-800">DesiMitti</span>
                        </Link>
                        <p className="text-gray-500 text-base">
                            Bringing pure, authentic Ayurvedic wellness to modern lifestyles.
                        </p>
                        <div className="flex space-x-6">
                            {/* Social icons would go here */}
                        </div>
                    </div>
                    <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Shop</h3>
                                <ul className="mt-4 space-y-4">
                                    <li><Link to="/shop?category=herbal" className="text-base text-gray-500 hover:text-gray-900">Herbal Powders</Link></li>
                                    <li><Link to="/shop?category=masala" className="text-base text-gray-500 hover:text-gray-900">Masalas</Link></li>
                                    <li><Link to="/shop?category=blends" className="text-base text-gray-500 hover:text-gray-900">Wellness Blends</Link></li>
                                </ul>
                            </div>
                            <div className="mt-12 md:mt-0">
                                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support</h3>
                                <ul className="mt-4 space-y-4">
                                    <li><Link to="/contact" className="text-base text-gray-500 hover:text-gray-900">Contact Us</Link></li>
                                    <li><Link to="/shipping" className="text-base text-gray-500 hover:text-gray-900">Shipping Policy</Link></li>
                                    <li><Link to="/returns" className="text-base text-gray-500 hover:text-gray-900">Returns</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-200 pt-8">
                    <p className="text-base text-gray-400 xl:text-center">
                        &copy; {new Date().getFullYear()} DesiMitti. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
