import React, { useState, useEffect } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, Package, Users, DollarSign } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import API from '../api';
import toast from 'react-hot-toast';

const Reports = () => {
    const [dailyReport, setDailyReport] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [summary, setSummary] = useState(null);

    useEffect(() => {
        fetchReport();
    }, [selectedDate]);

    const fetchReport = async () => {
        try {
            const [reportRes, summaryRes] = await Promise.all([
                API.get(`/reports/daily?date=${selectedDate}`),
                API.get('/reports/summary')
            ]);
            setDailyReport(reportRes.data);
            setSummary(summaryRes.data);
        } catch (error) {
            toast.error('Failed to fetch reports');
        }
    };

    const totalRevenue = dailyReport.reduce((sum, item) => sum + item.subtotal, 0);
    const uniqueCustomers = [...new Set(dailyReport.map(r => r.customer_name))].length;

    const productSales = dailyReport.reduce((acc, item) => {
        acc[item.product_name] = (acc[item.product_name] || 0) + item.quantity_sold;
        return acc;
    }, {});

    const pieData = Object.entries(productSales).map(([name, value]) => ({ name, value }));

    const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

    const exportToCSV = () => {
        const headers = ['Customer Name', 'Product Name', 'Quantity', 'Subtotal', 'Sale Date', 'Total Amount'];
        const csvData = dailyReport.map(item => [
            item.customer_name,
            item.product_name,
            item.quantity_sold,
            item.subtotal,
            item.saleDate,
            item.totalAmount
        ]);
        
        const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sales_report_${selectedDate}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        toast.success('Report downloaded');
    };

    const stats = [
        { title: 'Total Revenue', value: totalRevenue, icon: DollarSign, color: 'from-green-500 to-green-600' },
        { title: 'Total Sales', value: dailyReport.length, icon: TrendingUp, color: 'from-blue-500 to-blue-600' },
        { title: 'Customers Served', value: uniqueCustomers, icon: Users, color: 'from-purple-500 to-purple-600' },
        { title: 'Items Sold', value: dailyReport.reduce((sum, i) => sum + i.quantity_sold, 0), icon: Package, color: 'from-orange-500 to-orange-600' },
    ];

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Reports</h1>
                    <p className="text-gray-600">Daily sales analytics</p>
                </div>
                <div className="flex gap-3">
                    <input
                        type="date"
                        className="input-field"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />
                    <button onClick={exportToCSV} className="btn-primary flex items-center gap-2">
                        <Download className="w-4 h-4" /> Export CSV
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="card">
                        <div className="flex items-center justify-between">
                            <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-xl`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-gray-800">
                                {stat.title === 'Total Revenue' ? `${stat.value.toLocaleString()} RWF` : stat.value}
                            </span>
                        </div>
                        <h3 className="text-gray-600 font-medium mt-2">{stat.title}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Sales Chart */}
                <div className="card">
                    <h2 className="text-xl font-bold mb-4">Sales Overview</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={dailyReport}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="product_name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="quantity_sold" stroke="#3B82F6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Product Distribution */}
                <div className="card">
                    <h2 className="text-xl font-bold mb-4">Product Sales Distribution</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Detailed Report Table */}
            <div className="card">
                <h2 className="text-xl font-bold mb-4">Transaction Details</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold">Customer</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">Product</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">Qty</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">Subtotal</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dailyReport.map((item, index) => (
                                <tr key={index} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-3">{item.customer_name}</td>
                                    <td className="px-4 py-3">{item.product_name}</td>
                                    <td className="px-4 py-3">{item.quantity_sold}</td>
                                    <td className="px-4 py-3 font-semibold text-green-600">{item.subtotal.toLocaleString()} RWF</td>
                                    <td className="px-4 py-3 text-gray-600">{item.saleDate}</td>
                                </tr>
                            ))}
                        </tbody>
                        {dailyReport.length > 0 && (
                            <tfoot className="bg-gray-50 font-bold">
                                <tr>
                                    <td colSpan="3" className="px-4 py-3 text-right">Total:</td>
                                    <td className="px-4 py-3 text-green-600">{totalRevenue.toLocaleString()} RWF</td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                    {dailyReport.length === 0 && (
                        <p className="text-center text-gray-500 py-8">No sales recorded for this date</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Reports;