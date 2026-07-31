import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, Search, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { logout } from '../redux/authSlice';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const { cartItems, totalQuantity } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${searchQuery}`);
        }
    };

    return (
        <nav className="sticky-nav px-4 md:px-8 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <motion.div
                        initial={{ rotate: -10 }}
                        animate={{ rotate: 0 }}
                        className="bg-secondary p-1 rounded-md text-white"
                    >
                        <ShoppingCart size={24} />
                    </motion.div>
                    <span className="hidden sm:inline">Creative<span className="text-secondary">Shop</span></span>
                </Link>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative hidden md:block">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                </form>

                {/* Actions */}
                <div className="flex items-center gap-4 md:gap-6">
                    <div className="relative group">
                        <button
                            className="flex items-center gap-1 text-gray-600 hover:text-secondary transition-colors py-2"
                            onMouseEnter={() => setIsProfileOpen(true)}
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                        >
                            <User size={22} />
                            <div className="hidden lg:block text-left">
                                <p className="text-[10px] leading-tight text-gray-400">Hello, {user ? user.name : 'Sign in'}</p>
                                <p className="text-sm font-semibold flex items-center">Account <ChevronDown size={14} /></p>
                            </div>
                        </button>

                        <AnimatePresence>
                            {isProfileOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    onMouseLeave={() => setIsProfileOpen(false)}
                                    className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-premium border border-gray-100 py-2 z-50"
                                >
                                    {user ? (
                                        <>
                                            <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Profile</Link>
                                            <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Order History</Link>
                                            {user.role === 'Admin' && (
                                                <Link to="/admin" className="block px-4 py-2 text-sm text-secondary font-semibold hover:bg-gray-50 border-t border-gray-50 flex items-center gap-2">
                                                    Admin Dashboard
                                                </Link>
                                            )}
                                            <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-gray-50 flex items-center gap-2 mt-2">
                                                <LogOut size={14} /> Sign Out
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/login" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 font-medium">Sign In</Link>
                                            <div className="px-4 py-2">
                                                <Link to="/register" className="block w-full text-center bg-secondary text-white py-1.5 rounded-md text-sm font-semibold hover:bg-secondary-dark transition-colors">Start Here</Link>
                                            </div>
                                        </>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link to="/cart" className="relative text-gray-600 hover:text-secondary transition-colors p-2">
                        <ShoppingCart size={24} />
                        {totalQuantity > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
                            >
                                {totalQuantity}
                            </motion.span>
                        )}
                    </Link>

                    <button className="md:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Search & Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden overflow-hidden mt-4 pb-4"
                    >
                        <form onSubmit={handleSearch} className="relative mb-4">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        </form>
                        <div className="grid grid-cols-2 gap-2">
                            <Link to="/category/electronics" className="p-3 bg-gray-50 rounded-lg text-center text-sm font-medium">Electronics</Link>
                            <Link to="/category/fashion" className="p-3 bg-gray-50 rounded-lg text-center text-sm font-medium">Fashion</Link>
                            <Link to="/category/home" className="p-3 bg-gray-50 rounded-lg text-center text-sm font-medium">Home</Link>
                            <Link to="/category/beauty" className="p-3 bg-gray-50 rounded-lg text-center text-sm font-medium">Beauty</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
