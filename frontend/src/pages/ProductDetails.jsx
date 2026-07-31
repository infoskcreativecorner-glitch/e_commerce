import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ShieldCheck, Truck, RefreshCw, ChevronLeft } from 'lucide-react';
import axios from 'axios';
import { addToCart } from '../redux/cartSlice';
import toast from 'react-hot-toast';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`https://localhost:7196/api/products/${id}`);
                setProduct(res.data);
            } catch (err) {
                toast.error('Product not found');
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    if (loading) return (
        <div className="max-w-7xl mx-auto px-4 py-20 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-secondary border-t-transparent"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-500 hover:text-secondary mb-8 transition-colors group"
            >
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Shop
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-3xl shadow-soft">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center min-h-[400px]"
                >
                    <img
                        src={product.imageUrl || 'https://via.placeholder.com/500'}
                        alt={product.title}
                        className="max-h-full object-contain mix-blend-multiply"
                    />
                </motion.div>

                {/* Info Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                >
                    <div className="space-y-2">
                        <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest leading-none">
                            {product.category}
                        </span>
                        <h1 className="text-3xl md:text-4xl font-bold text-primary">{product.title}</h1>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} className={i < 4 ? 'fill-secondary text-secondary' : 'text-gray-200'} />
                                ))}
                            </div>
                            <span className="text-gray-400 text-sm">(120 Reviews)</span>
                        </div>
                    </div>

                    <p className="text-3xl font-bold text-primary">${product.price}</p>

                    <p className="text-gray-600 leading-relaxed border-t border-b border-gray-100 py-6">
                        {product.description}
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => {
                                    dispatch(addToCart(product));
                                    toast.success('Successfully added to cart!');
                                }}
                                className="btn-primary flex-1 py-4 flex items-center justify-center gap-3 text-lg"
                            >
                                <ShoppingCart size={22} /> Add to Cart
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-6">
                            {[
                                { icon: <Truck size={20} />, text: 'Free Shipping' },
                                { icon: <RefreshCw size={20} />, text: '30 Days Return' },
                                { icon: <ShieldCheck size={20} />, text: 'Secure Checkout' }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 text-center">
                                    <div className="p-3 bg-gray-50 rounded-xl text-secondary">{item.icon}</div>
                                    <span className="text-[10px] font-bold text-gray-500">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetails;
