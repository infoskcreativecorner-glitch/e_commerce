import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchProducts } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';

const HomePage = () => {
    const dispatch = useDispatch();
    const { products, isLoading, isError } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Hero Section */}
            <section className="relative h-[400px] md:h-[500px] bg-primary overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent z-10" />
                <div className="max-w-7xl mx-auto h-full flex items-center px-4 md:px-8 relative z-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-lg text-white space-y-6"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            Upgrade Your <span className="text-secondary">Lifestyle</span> With Tech
                        </h1>
                        <p className="text-gray-300 text-lg">
                            Experience the future of electronics with our handpicked collection of premium gadgets and home entertainment.
                        </p>
                        <div className="flex gap-4">
                            <button className="btn-primary flex items-center gap-2">
                                Shop Now <ArrowRight size={18} />
                            </button>
                            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-2 px-6 rounded-lg transition-all">
                                Learn More
                            </button>
                        </div>
                    </motion.div>
                </div>
                {/* Background Decorative Circles */}
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
            </section>

            {/* Features Bar */}
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-soft">
                    {[
                        { icon: <Truck className="text-secondary" />, title: 'Free Delivery', desc: 'On orders over $99' },
                        { icon: <Shield className="text-secondary" />, title: 'Secure Payment', desc: '100% secure transaction' },
                        { icon: <Zap className="text-secondary" />, title: 'Fast Support', desc: '24/7 online support' },
                        { icon: <ArrowRight className="text-secondary" />, title: 'Easy Returns', desc: '30-day return policy' }
                    ].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 px-4 border-r last:border-0 border-gray-100 h-full">
                            <div className="p-2 bg-gray-50 rounded-lg">{feature.icon}</div>
                            <div className="hidden sm:block">
                                <p className="text-sm font-bold">{feature.title}</p>
                                <p className="text-[10px] text-gray-400">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Products Grid */}
            <section className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-primary">Featured Products</h2>
                        <div className="w-12 h-1 bg-secondary mt-1 rounded-full" />
                    </div>
                    <button className="text-secondary font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                        See All <ArrowRight size={16} />
                    </button>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="animate-pulse bg-white rounded-xl h-80 shadow-soft" />
                        ))}
                    </div>
                ) : isError ? (
                    <div className="text-center py-20">
                        <p className="text-red-500">Failed to load products. Please try again later.</p>
                    </div>
                ) : (
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                    >
                        {products.map((product) => (
                            <motion.div key={product.id} variants={item}>
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </section>

            {/* Newsletter */}
            <section className="bg-gray-100 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Subscribe to our newsletter</h2>
                    <p className="text-gray-500 mb-8 max-w-lg mx-auto">
                        Get the latest updates on new products and upcoming sales directly in your inbox.
                    </p>
                    <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        />
                        <button className="btn-primary">Subscribe</button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
