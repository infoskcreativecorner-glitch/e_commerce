import React from 'react';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { addToCart } from '../redux/cartSlice';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault();
        dispatch(addToCart(product));
        toast.success(`${product.title} added to cart!`, {
            style: {
                borderRadius: '10px',
                background: '#232f3e',
                color: '#fff',
            },
        });
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="card group flex flex-col h-full"
        >
            <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-gray-50 pt-[100%]">
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    src={product.imageUrl || 'https://via.placeholder.com/300'}
                    alt={product.title}
                    className="absolute inset-0 w-full h-full object-contain p-4 mix-blend-multiply"
                    loading="lazy"
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 bg-white rounded-full shadow-soft text-gray-400 hover:text-red-500 transition-colors">
                        <Heart size={18} />
                    </button>
                </div>
            </Link>

            <div className="p-4 flex flex-col flex-1">
                <Link to={`/product/${product.id}`} className="block mb-1">
                    <span className="text-[12px] text-gray-400 font-medium uppercase tracking-wider">{product.category}</span>
                    <h3 className="font-semibold text-gray-800 line-clamp-2 hover:text-secondary transition-colors h-10 mb-2">
                        {product.title}
                    </h3>
                </Link>

                <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < 4 ? 'fill-secondary text-secondary' : 'text-gray-200'} />
                    ))}
                    <span className="text-xs text-gray-400 ml-1">(120)</span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-primary font-sans">
                            ${product.price}
                        </span>
                        <span className="text-[10px] text-green-600 font-medium">In Stock</span>
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleAddToCart}
                        className="bg-secondary p-2.5 rounded-lg text-white shadow-sm hover:shadow-md transition-all group/btn"
                    >
                        <ShoppingCart size={20} className="group-hover/btn:scale-110 transition-transform" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
