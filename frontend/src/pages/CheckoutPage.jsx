import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, ShieldCheck, CheckCircle, ArrowRight, ChevronLeft } from 'lucide-react';
import axios from 'axios';
import { clearCart } from '../redux/cartSlice';
import toast from 'react-hot-toast';

const CheckoutPage = () => {
    const { cartItems, totalAmount } = useSelector((state) => state.cart);
    const { user, token } = useSelector((state) => state.auth);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error('Please login to place an order');
            navigate('/login');
            return;
        }

        setIsProcessing(true);

        try {
            const orderData = {
                orderItems: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.quantity
                }))
            };

            await axios.post('https://localhost:7196/api/orders', orderData, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setIsSuccess(true);
            dispatch(clearCart());
            toast.success('Order placed successfully!');
        } catch (err) {
            toast.error('Failed to place order. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-24 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-12 rounded-3xl shadow-premium inline-block max-w-lg"
                >
                    <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={40} className="text-green-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-primary mb-4">Order Confirmed!</h2>
                    <p className="text-gray-500 mb-8">
                        Thank you for your purchase. We've received your order and we'll notify you once it has shipped.
                    </p>
                    <div className="space-y-4">
                        <button
                            onClick={() => navigate('/')}
                            className="btn-primary w-full py-4 flex items-center justify-center gap-2"
                        >
                            Continue Shopping <ArrowRight size={18} />
                        </button>
                        <button
                            onClick={() => navigate('/orders')}
                            className="text-secondary font-bold hover:underline"
                        >
                            View Order History
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-gray-500 hover:text-secondary mb-8 group transition-colors">
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Cart
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Checkout Form */}
                <div className="space-y-8">
                    <section className="bg-white p-8 rounded-2xl shadow-soft">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Truck size={24} className="text-secondary" /> Shipping Information
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" defaultValue={user?.name} />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-sm font-semibold text-gray-700">Address line</label>
                                <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" placeholder="Street address" />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700">City</label>
                                <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700">Postal Code</label>
                                <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" />
                            </div>
                        </div>
                    </section>

                    <section className="bg-white p-8 rounded-2xl shadow-soft">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <CreditCard size={24} className="text-secondary" /> Payment Method
                        </h2>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 border-2 border-secondary bg-secondary/5 rounded-xl">
                                <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                                    <CreditCard size={24} />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold">Credit / Debit Card</p>
                                    <p className="text-xs text-gray-500">Secure encryption</p>
                                </div>
                                <div className="w-5 h-5 rounded-full border-4 border-secondary"></div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                <div className="md:col-span-2">
                                    <label className="text-sm font-semibold text-gray-700">Card Number</label>
                                    <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" placeholder="0000 0000 0000 0000" />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-700">Expiry Date</label>
                                    <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" placeholder="MM / YY" />
                                </div>
                                <div>
                                    <label className="text-sm font-semibold text-gray-700">CVV</label>
                                    <input type="text" className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-200" placeholder="123" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Summary Card */}
                <div className="space-y-8">
                    <section className="bg-primary text-white p-8 rounded-2xl shadow-premium">
                        <h2 className="text-xl font-bold mb-6">Your Order</h2>
                        <div className="space-y-4 mb-8">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex justify-between items-center gap-4">
                                    <div className="flex items-center gap-3">
                                        <span className="w-6 h-6 flex items-center justify-center bg-white/10 rounded text-xs">{item.quantity}x</span>
                                        <span className="text-sm truncate max-w-[150px]">{item.title}</span>
                                    </div>
                                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/10 pt-6 space-y-4">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span>${totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span className="text-green-400">FREE</span>
                            </div>
                            <div className="flex justify-between text-2xl font-bold pt-4">
                                <span>Total</span>
                                <span className="text-secondary">${totalAmount.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={isProcessing}
                            className="w-full btn-primary bg-secondary hover:bg-secondary-dark py-4 mt-8 flex items-center justify-center gap-3 text-lg disabled:opacity-70"
                        >
                            {isProcessing ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    Place Order <ShieldCheck size={22} />
                                </>
                            )}
                        </button>
                        <p className="text-center text-[10px] text-gray-400 mt-4">
                            By clicking "Place Order", you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
