import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CreditCard } from 'lucide-react';
import { removeFromCart, updateQuantity } from '../redux/cartSlice';
import toast from 'react-hot-toast';

const CartPage = () => {
    const { cartItems, totalAmount } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
        toast.error('Item removed from cart');
    };

    const handleQuantity = (id, currentQty, delta) => {
        const newQty = currentQty + delta;
        if (newQty > 0) {
            dispatch(updateQuantity({ id, quantity: newQty }));
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-12 rounded-2xl shadow-soft inline-block"
                >
                    <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag size={40} className="text-gray-300" />
                    </div>
                    <h2 className="text-2xl font-bold text-primary mb-4">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8 max-w-xs mx-auto">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/" className="btn-primary inline-flex items-center gap-2">
                        Start Shopping <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <h1 className="text-3xl font-bold text-primary mb-8 flex items-center gap-3">
                Shopping Cart <span className="text-gray-400 text-lg font-normal">({cartItems.length} items)</span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    <AnimatePresence>
                        {cartItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="bg-white p-4 md:p-6 rounded-2xl shadow-soft flex gap-6 items-center border border-transparent hover:border-gray-100 transition-all"
                            >
                                <Link to={`/product/${item.id}`} className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden p-2">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                                </Link>

                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-2">
                                        <Link to={`/product/${item.id}`} className="text-lg font-bold text-primary hover:text-secondary truncate">
                                            {item.title}
                                        </Link>
                                        <button onClick={() => handleRemove(item.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div className="flex items-center gap-4 bg-gray-50 rounded-lg p-1.5 border border-gray-100">
                                            <button
                                                onClick={() => handleQuantity(item.id, item.quantity, -1)}
                                                className="p-1 hover:bg-white rounded transition-colors text-gray-500"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                                            <button
                                                onClick={() => handleQuantity(item.id, item.quantity, 1)}
                                                className="p-1 hover:bg-white rounded transition-colors text-gray-500"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm text-gray-400 mb-1">${item.price} each</p>
                                            <p className="text-xl font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-2xl shadow-premium sticky top-24 border border-gray-50">
                        <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span>${totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Shipping</span>
                                <span className="text-green-600 font-medium">FREE</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Tax</span>
                                <span>$0.00</span>
                            </div>
                            <div className="border-t border-gray-100 pt-4 flex justify-between text-xl font-bold text-primary">
                                <span>Total</span>
                                <span>${totalAmount.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/checkout')}
                            className="w-full btn-primary py-4 flex items-center justify-center gap-3 text-lg"
                        >
                            Checkout <CreditCard size={20} />
                        </button>

                        <div className="mt-6">
                            <img src="https://wp.alithemes.com/html/evara/evara-frontend/assets/imgs/theme/payment-method.png" alt="Payment Methods" className="mx-auto" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
