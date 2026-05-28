import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Trash2, User, Package, DollarSign } from 'lucide-react';
import API from '../api';
import toast from 'react-hot-toast';

const Sales = () => {
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [cart, setCart] = useState([]);
    const [showNewCustomer, setShowNewCustomer] = useState(false);
    const [newCustomer, setNewCustomer] = useState({ names: '', phone: '', email: '' });

    useEffect(() => {
        fetchCustomers();
        fetchProducts();
    }, []);

    const fetchCustomers = async () => {
        const response = await API.get('/customers');
        setCustomers(response.data);
    };

    const fetchProducts = async () => {
        const response = await API.get('/products');
        setProducts(response.data);
    };

    const addToCart = (product) => {
        const existing = cart.find(item => item.productId === product.productId);
        if (existing) {
            if (existing.quantity + 1 > product.quantity) {
                toast.error('Not enough stock');
                return;
            }
            setCart(cart.map(item => 
                item.productId === product.productId 
                ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
                : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1, subtotal: product.price }]);
        }
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.productId !== productId));
    };

    const updateQuantity = (productId, newQuantity) => {
        const product = products.find(p => p.productId === productId);
        if (newQuantity > product.quantity) {
            toast.error('Not enough stock');
            return;
        }
        if (newQuantity < 1) {
            removeFromCart(productId);
            return;
        }
        setCart(cart.map(item => 
            item.productId === productId 
            ? { ...item, quantity: newQuantity, subtotal: newQuantity * item.price }
            : item
        ));
    };

    const handleAddCustomer = async () => {
        try {
            await API.post('/customers', newCustomer);
            toast.success('Customer added');
            fetchCustomers();
            setShowNewCustomer(false);
            setNewCustomer({ names: '', phone: '', email: '' });
        } catch (error) {
            toast.error('Failed to add customer');
        }
    };

    const completeSale = async () => {
        if (!selectedCustomer) {
            toast.error('Please select a customer');
            return;
        }
        if (cart.length === 0) {
            toast.error('Cart is empty');
            return;
        }

        const totalAmount = cart.reduce((sum, item) => sum + item.subtotal, 0);
        
        try {
            await API.post('/sales', {
                customerId: selectedCustomer,
                items: cart.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    subtotal: item.subtotal
                })),
                totalAmount
            });
            toast.success('Sale completed successfully!');
            setCart([]);
            setSelectedCustomer('');
            fetchProducts();
        } catch (error) {
            toast.error('Sale failed');
        }
    };

    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Point of Sale</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Products Section */}
                <div className="lg:col-span-2 card">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <Package className="w-5 h-5" /> Products
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {products.map(product => (
                            <button
                                key={product.productId}
                                onClick={() => addToCart(product)}
                                disabled={product.quantity === 0}
                                className="p-3 border rounded-lg hover:border-blue-500 hover:shadow-md transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <p className="font-semibold text-sm">{product.name}</p>
                                <p className="text-green-600 font-bold text-sm">{product.price.toLocaleString()} RWF</p>
                                <p className="text-xs text-gray-500">Stock: {product.quantity}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cart Section */}
                <div className="card">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5" /> Cart
                    </h2>

                    {/* Customer Selection */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Customer</label>
                        <select 
                            className="input-field" 
                            value={selectedCustomer}
                            onChange={(e) => setSelectedCustomer(e.target.value)}
                        >
                            <option value="">Select customer</option>
                            {customers.map(c => (
                                <option key={c.customerId} value={c.customerId}>{c.names}</option>
                            ))}
                        </select>
                        <button 
                            onClick={() => setShowNewCustomer(true)}
                            className="text-blue-600 text-sm mt-2 hover:underline"
                        >
                            + New Customer
                        </button>
                    </div>

                    {/* Cart Items */}
                    <div className="space-y-2 max-h-96 overflow-y-auto mb-4">
                        {cart.map(item => (
                            <div key={item.productId} className="flex items-center justify-between p-2 border rounded">
                                <div className="flex-1">
                                    <p className="font-medium text-sm">{item.name}</p>
                                    <p className="text-xs text-gray-500">{item.price.toLocaleString()} RWF</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value))}
                                        className="w-16 px-2 py-1 border rounded text-center"
                                        min="1"
                                    />
                                    <button onClick={() => removeFromCart(item.productId)} className="text-red-500">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Total */}
                    <div className="border-t pt-4">
                        <div className="flex justify-between mb-4">
                            <span className="font-bold">Total:</span>
                            <span className="text-2xl font-bold text-green-600">{total.toLocaleString()} RWF</span>
                        </div>
                        <button onClick={completeSale} className="btn-primary w-full">
                            Complete Sale
                        </button>
                    </div>
                </div>
            </div>

            {/* New Customer Modal */}
            {showNewCustomer && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="card max-w-md w-full">
                        <h2 className="text-2xl font-bold mb-4">New Customer</h2>
                        <div className="space-y-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="input-field"
                                value={newCustomer.names}
                                onChange={(e) => setNewCustomer({...newCustomer, names: e.target.value})}
                            />
                            <input
                                type="tel"
                                placeholder="Phone"
                                className="input-field"
                                value={newCustomer.phone}
                                onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="input-field"
                                value={newCustomer.email}
                                onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                            />
                            <div className="flex gap-3">
                                <button onClick={handleAddCustomer} className="btn-primary flex-1">Add</button>
                                <button onClick={() => setShowNewCustomer(false)} className="btn-secondary flex-1">Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Sales;