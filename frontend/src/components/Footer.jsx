import React from 'react';
import { ShoppingCart, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-primary text-gray-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2">
                            <div className="bg-secondary p-1 rounded-md text-white">
                                <ShoppingCart size={24} />
                            </div>
                            Creative<span>Shop</span>
                        </Link>
                        <p className="text-sm leading-relaxed text-gray-400">
                            Leading electronics retailer providing premium gadgets and modern technology solutions for your home and lifestyle.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-white rounded-lg transition-all"><Facebook size={20} /></a>
                            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-white rounded-lg transition-all"><Twitter size={20} /></a>
                            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-white rounded-lg transition-all"><Instagram size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h3 className="text-white font-bold text-lg">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
                            <li><Link to="/search" className="hover:text-secondary transition-colors">Shop Products</Link></li>
                            <li><Link to="/cart" className="hover:text-secondary transition-colors">Shopping Cart</Link></li>
                            <li><Link to="/orders" className="hover:text-secondary transition-colors">Order History</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-6">
                        <h3 className="text-white font-bold text-lg">Categories</h3>
                        <ul className="space-y-3">
                            <li><Link to="/category/electronics" className="hover:text-secondary transition-colors">Electronics</Link></li>
                            <li><Link to="/category/fashion" className="hover:text-secondary transition-colors">Fashion</Link></li>
                            <li><Link to="/category/home" className="hover:text-secondary transition-colors">Home & Kitchen</Link></li>
                            <li><Link to="/category/beauty" className="hover:text-secondary transition-colors">Beauty</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h3 className="text-white font-bold text-lg">Store Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-secondary mt-1 flex-shrink-0" size={18} />
                                <span>123 Tech Avenue, Innovation City, Silicon State 54321</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-secondary flex-shrink-0" size={18} />
                                <span>+1 (234) 567-890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-secondary flex-shrink-0" size={18} />
                                <span>support@creativeshop.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:row items-center justify-between gap-4 text-xs text-gray-500">
                    <p>© 2026 CreativeShop E-Commerce. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="#" className="hover:text-white transition-colors">Cookies Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
