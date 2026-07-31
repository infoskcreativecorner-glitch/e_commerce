import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'animate-framer'; // Correction: Actually framer-motion
import { Package, ChevronRight, Clock, CheckCircle, Truck, XCircle, AlertCircle } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const OrdersPage = () => {
    const { user, token } = useSelector((state) => state.auth);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const res = await axios.get('https://localhost:7196/api/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setOrders(res.data);
            } catch (err) {
                toast.error('Failed to fetch orders');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user, token, navigate]);

    const getStatusIcon = (status) => {
        switch (status.toLowerCase()) {
            case 'pending': return <Clock className="text-yellow-500" size={18} />;
            case 'shipped': return <Truck className="text-blue-500" size={18} />;
            case 'delivered': return <CheckCircle className="text-green-500" size={18} />;
            case 'cancelled': return <XCircle className="text-red-500" size={18} />;
            default: return <AlertCircle className="text-gray-500" size={18} />;
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-secondary border-t-transparent"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <h1 className="text-3xl font-bold text-primary mb-8 flex items-center gap-3">
                My Orders <span className="text-gray-400 text-lg font-normal">({orders.length})</span>
            </h1>

            {orders.length === 0 ? (
                <div className="bg-white p-12 rounded-2xl shadow-soft text-center">
                    <Package size={48} className="text-gray-200 mx-auto mb-4" />
                    <h2 className="text-xl font-bold mb-2">No orders found</h2>
                    <p className="text-gray-500 mb-6">Looks like you haven't placed any orders yet.</p>
                    <Link to="/" className="btn-primary inline-block">Start Shopping</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <motion.div
                            key={order.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl shadow-soft overflow-hidden border border-gray-50 hover:border-gray-100 transition-all"
                        >
                            <div className="bg-gray-50/50 p-4 md:p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex flex-wrap gap-4 md:gap-10">
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Order Placed</p>
                                        <p className="text-sm font-semibold text-gray-700">{new Date(order.orderDate).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Total</p>
                                        <p className="text-sm font-semibold text-gray-700">${order.totalPrice.toFixed(2)}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Ship To</p>
                                        <p className="text-sm font-semibold text-gray-700">{user.name}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Order #</p>
                                    <p className="text-sm font-semibold text-gray-700">{order.id}</p>
                                </div>
                            </div>

                            <div className="p-4 md:p-6">
                                <div className="flex items-center gap-2 mb-6">
                                    {getStatusIcon(order.status)}
                                    <span className="font-bold text-sm uppercase tracking-wide">{order.status}</span>
                                </div>

                                <div className="space-y-6">
                                    {order.orderItems.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 items-center">
                                            <div className="w-16 h-16 bg-gray-50 rounded-lg p-2 flex-shrink-0">
                                                {/* In a real app we'd have the product image URL in order items too */}
                                                <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center text-gray-400">
                                                    <Package size={20} />
                                                </div>
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-bold text-gray-800 text-sm line-clamp-1">{item.productTitle}</h4>
                                                <p className="text-xs text-gray-500 mt-1">Quantity: {item.quantity} × ${item.price}</p>
                                            </div>
                                            <div className="text-right hidden sm:block">
                                                <Link
                                                    to={`/product/${item.productId}`}
                                                    className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline"
                                                >
                                                    Buy it again <ChevronRight size={14} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrdersPage;
