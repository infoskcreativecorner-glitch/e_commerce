import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, ShoppingBag, DollarSign, Package,
    Plus, Edit, Trash, ExternalLink, TrendingUp, X, Upload, Save
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import toast from 'react-hot-toast';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const AdminDashboard = () => {
    const { user, token } = useSelector((state) => state.auth);
    const [stats, setStats] = useState({ totalUsers: 0, totalOrders: 0, totalRevenue: 0 });
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        stock: '',
        imageUrl: ''
    });

    const navigate = useNavigate();

    const fetchData = async () => {
        try {
            const [statsRes, productsRes] = await Promise.all([
                axios.get('https://localhost:7196/api/orders/dashboard', {
                    headers: { Authorization: `Bearer ${token}` }
                }),
                axios.get('https://localhost:7196/api/products')
            ]);
            setStats(statsRes.data);
            setProducts(productsRes.data);
        } catch (err) {
            toast.error('Failed to fetch dashboard data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user || user.role !== 'Admin') {
            toast.error('Access Denied');
            navigate('/');
            return;
        }
        fetchData();
    }, [user, token, navigate]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            title: product.title,
            description: product.description,
            price: product.price.toString(),
            category: product.category,
            stock: product.stock.toString(),
            imageUrl: product.imageUrl || ''
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            await axios.delete(`https://localhost:7196/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Product deleted successfully');
            fetchData();
        } catch (err) {
            toast.error('Failed to delete product');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock)
            };

            if (editingProduct) {
                await axios.put(`https://localhost:7196/api/products/${editingProduct.id}`, payload, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Product updated successfully');
            } else {
                await axios.post('https://localhost:7196/api/products', payload, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Product added successfully');
            }
            setShowModal(false);
            setEditingProduct(null);
            setFormData({ title: '', description: '', price: '', category: '', stock: '', imageUrl: '' });
            fetchData();
        } catch (err) {
            toast.error(editingProduct ? 'Failed to update product' : 'Failed to add product');
        }
    };

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                fill: true,
                label: 'Revenue',
                data: [3000, 4500, 4200, 5800, 6500, 7200, 8500],
                borderColor: '#ff9900',
                backgroundColor: 'rgba(255, 153, 0, 0.1)',
                tension: 0.4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: { display: false },
        },
        scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
            x: { grid: { display: false } }
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-secondary border-t-transparent"></div>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {user?.name}</p>
                </div>
                <button
                    onClick={() => {
                        setEditingProduct(null);
                        setFormData({ title: '', description: '', price: '', category: '', stock: '', imageUrl: '' });
                        setShowModal(true);
                    }}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Add New Product
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {[
                    { label: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: <DollarSign />, color: 'bg-green-500', trend: '+12.5%' },
                    { label: 'Total Orders', value: stats.totalOrders, icon: <ShoppingBag />, color: 'bg-blue-500', trend: '+5.2%' },
                    { label: 'Total Users', value: stats.totalUsers, icon: <Users />, color: 'bg-purple-500', trend: '+2.1%' }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-2xl shadow-soft flex items-center gap-6"
                    >
                        <div className={`${stat.color} p-4 rounded-xl text-white`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-primary">{stat.value}</h3>
                            <span className="text-xs font-bold text-green-500 flex items-center gap-1">
                                <TrendingUp size={12} /> {stat.trend}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                {/* Charts */}
                <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-soft">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-bold text-lg">Revenue Overview</h2>
                    </div>
                    <div className="h-[300px]">
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>

                {/* Inventory Status */}
                <div className="bg-white p-8 rounded-2xl shadow-soft">
                    <h2 className="font-bold text-lg mb-6">Inventory Status</h2>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <span className="text-sm font-medium">In Stock</span>
                            </div>
                            <span className="font-bold">{products.filter(p => p.stock > 10).length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                <span className="text-sm font-medium">Low Stock</span>
                            </div>
                            <span className="font-bold">{products.filter(p => p.stock <= 10 && p.stock > 0).length}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                <span className="text-sm font-medium">Out of Stock</span>
                            </div>
                            <span className="font-bold">{products.filter(p => p.stock === 0).length}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Table */}
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                    <h2 className="font-bold text-lg">Product Management</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider font-bold">
                                <th className="px-8 py-4">Product</th>
                                <th className="px-8 py-4">Category</th>
                                <th className="px-8 py-4">Price</th>
                                <th className="px-8 py-4">Stock</th>
                                <th className="px-8 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-4">
                                        <div className="flex items-center gap-4">
                                            <img src={product.imageUrl} className="w-10 h-10 rounded-lg object-contain bg-gray-50" />
                                            <span className="font-bold text-sm text-primary">{product.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-4 text-sm text-gray-500">{product.category}</td>
                                    <td className="px-8 py-4 font-bold">${product.price}</td>
                                    <td className="px-8 py-4">
                                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${product.stock > 10 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {product.stock} in stock
                                        </span>
                                    </td>
                                    <td className="px-8 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => handleEdit(product)} className="p-2 text-gray-400 hover:text-blue-500 transition-colors"><Edit size={18} /></button>
                                            <button onClick={() => handleDelete(product.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash size={18} /></button>
                                            <Link to={`/product/${product.id}`} className="p-2 text-gray-400 hover:text-secondary transition-colors"><ExternalLink size={18} /></Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Product Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowModal(false)}
                            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-premium overflow-hidden"
                        >
                            <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-primary">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Product Title</label>
                                        <input
                                            name="title" required value={formData.title} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Category</label>
                                        <select
                                            name="category" required value={formData.category} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                                        >
                                            <option value="">Select Category</option>
                                            <option value="Electronics">Electronics</option>
                                            <option value="Fashion">Fashion</option>
                                            <option value="Home">Home</option>
                                            <option value="Beauty">Beauty</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Price ($)</label>
                                        <input
                                            name="price" type="number" step="0.01" required value={formData.price} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Stock Quantity</label>
                                        <input
                                            name="stock" type="number" required value={formData.stock} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Image URL</label>
                                        <div className="relative">
                                            <input
                                                name="imageUrl" required value={formData.imageUrl} onChange={handleInputChange}
                                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                                            />
                                            <Upload className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-sm font-semibold text-gray-700">Description</label>
                                        <textarea
                                            name="description" required rows="4" value={formData.description} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button" onClick={() => setShowModal(false)}
                                        className="flex-1 py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-[2] py-4 btn-primary flex items-center justify-center gap-2"
                                    >
                                        <Save size={20} /> {editingProduct ? 'Update Product' : 'Create Product'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDashboard;
