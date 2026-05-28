import React, { useState, useEffect } from 'react';
import { TrendingUp, Package, Users, DollarSign, AlertCircle } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../api';
import toast from 'react-hot-toast';

const Home = () => {
    const [summary, setSummary] = useState(null);
    const [recentSales, setRecentSales] = useState([]);
    const [lowStock, setLowStock] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [summaryRes, salesRes, productsRes] = await Promise.all([
                API.get('/reports/summary'),
                API.get('/sales'),
                API.get('/products')
            ]);
            setSummary(summaryRes.data);
            setRecentSales(salesRes.data.slice(0, 5));
            setLowStock(productsRes.data.filter(p => p.quantity < 10));
        } catch (error) {
            toast.error('Failed to load dashboard');
        }
    };

    const stats = [
        { title: 'Today\'s Revenue', value: summary?.total_revenue || 0, icon: DollarSign, color: 'from-green-500 to-green-600' },
        { title: 'Total Sales', value: summary?.total_sales || 0, icon: TrendingUp, color: 'from-blue-500 to-blue-600' },
        { title: 'Customers Served', value: summary?.unique_customers || 0, icon: Users, color: 'from-purple-500 to-purple-600' },
        { title: 'Items Sold', value: summary?.total_items_sold || 0, icon: Package, color: 'from-orange-500 to-orange-600' },
    ];

    return (
        <div className="p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-600">Welcome back! Here's your store overview</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="card hover:scale-105 transition-transform duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-gray-800">
                                {stat.title === 'Today\'s Revenue' ? `${stat.value.toLocaleString()} RWF` : stat.value}
                            </span>
                        </div>
                        <h3 className="text-gray-600 font-medium">{stat.title}</h3>
                    </div>
                ))}
            </div>

            {/* Alerts */}
            {lowStock.length > 0 && (
                <div className="card bg-yellow-50 border-l-4 border-yellow-500 mb-8">
                    <div className="flex items-start space-x-3">
                        <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-semibold text-yellow-800">Low Stock Alert</h3>
                            <p className="text-yellow-700 text-sm">
                                {lowStock.map(p => `${p.name} (${p.quantity} left)`).join(', ')}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Recent Sales */}
            <div className="card">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Transactions</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr><th className="px-4 py-2 text-left">Sale ID</th><th className="px-4 py-2 text-left">Customer</th><th className="px-4 py-2 text-left">Amount</th><th className="px-4 py-2 text-left">Date</th></tr>
                        </thead>
                        <tbody>
                            {recentSales.map((sale) => (
                                <tr key={sale.saleId} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-2">#{sale.saleId}</td>
                                    <td className="px-4 py-2">{sale.customer_name}</td>
                                    <td className="px-4 py-2 font-semibold text-green-600">{sale.totalAmount.toLocaleString()} RWF</td>
                                    <td className="px-4 py-2 text-gray-600">{sale.saleDate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Home;