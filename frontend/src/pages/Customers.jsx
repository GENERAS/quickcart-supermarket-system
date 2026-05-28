import React, { useState, useEffect } from 'react';
import { Users, Plus, Search, Phone, Mail } from 'lucide-react';
import API from '../api';
import toast from 'react-hot-toast';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ names: '', phone: '', email: '' });
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        const response = await API.get('/customers');
        setCustomers(response.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/customers', formData);
            toast.success('Customer added successfully');
            fetchCustomers();
            setShowModal(false);
            setFormData({ names: '', phone: '', email: '' });
        } catch (error) {
            toast.error('Failed to add customer');
        }
    };

    const filteredCustomers = customers.filter(c => 
        c.names.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone?.includes(searchTerm)
    );

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Customers</h1>
                    <p className="text-gray-600">Manage your customer base</p>
                </div>
                <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Customer
                </button>
            </div>

            <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search customers..."
                    className="input-field pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCustomers.map((customer) => (
                    <div key={customer.customerId} className="card hover:shadow-2xl transition-all duration-300">
                        <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-800">{customer.names}</h3>
                                {customer.phone && (
                                    <p className="text-gray-600 text-sm flex items-center gap-1 mt-1">
                                        <Phone className="w-3 h-3" /> {customer.phone}
                                    </p>
                                )}
                                {customer.email && (
                                    <p className="text-gray-600 text-sm flex items-center gap-1">
                                        <Mail className="w-3 h-3" /> {customer.email}
                                    </p>
                                )}
                                <p className="text-xs text-gray-400 mt-2">ID: #{customer.customerId}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="card max-w-md w-full">
                        <h2 className="text-2xl font-bold mb-4">Add Customer</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Full Name *"
                                className="input-field"
                                value={formData.names}
                                onChange={(e) => setFormData({...formData, names: e.target.value})}
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="input-field"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="input-field"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                            <div className="flex gap-3 pt-4">
                                <button type="submit" className="btn-primary flex-1">Add Customer</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Customers;