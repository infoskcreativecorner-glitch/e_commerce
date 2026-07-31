import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Shield, Camera, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const ProfilePage = () => {
    const { user } = useSelector((state) => state.auth);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        address: user?.address || '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Profile updated successfully! (Demo)');
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="bg-white rounded-3xl shadow-soft overflow-hidden border border-gray-50">
                {/* Profile Header */}
                <div className="h-32 bg-primary relative">
                    <div className="absolute -bottom-12 left-8 flex items-end gap-6">
                        <div className="relative group">
                            <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-premium">
                                <div className="w-full h-full bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                                    <User size={40} />
                                </div>
                            </div>
                            <button className="absolute bottom-1 right-1 p-1.5 bg-secondary text-white rounded-lg shadow-sm hover:scale-110 transition-transform">
                                <Camera size={14} />
                            </button>
                        </div>
                        <div className="pb-2">
                            <h2 className="text-2xl font-bold text-primary">{user?.name}</h2>
                            <p className="text-gray-400 text-sm font-medium">{user?.role} Member</p>
                        </div>
                    </div>
                </div>

                <div className="pt-20 px-8 pb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                                    <Shield size={18} className="text-secondary" /> Account Security
                                </h3>
                                <p className="text-xs text-gray-500 mb-4">Your account is secured with 256-bit encryption.</p>
                                <button className="text-sm font-bold text-secondary hover:underline">Change Password</button>
                            </div>
                        </div>

                        {/* Edit Form */}
                        <div className="md:col-span-2">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="name"
                                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                            <User className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
                                        <div className="relative">
                                            <input
                                                type="email"
                                                name="email"
                                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 cursor-not-allowed"
                                                value={formData.email}
                                                readOnly
                                            />
                                            <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-sm font-semibold text-gray-700 ml-1">Delivery Address</label>
                                        <div className="relative">
                                            <textarea
                                                name="address"
                                                rows="3"
                                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                                                placeholder="Enter your default shipping address"
                                                value={formData.address}
                                                onChange={handleChange}
                                            ></textarea>
                                            <MapPin className="absolute left-4 top-4 text-gray-400" size={18} />
                                        </div>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="btn-primary flex items-center gap-2"
                                >
                                    <Save size={18} /> Save Changes
                                </motion.button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
