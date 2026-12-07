
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';
import AdminLayout from './AdminLayout';
import { api, money } from '../../api';

// Demo sales data — replace with API data when available
const salesData = [
    { month: 'Jan', sales: 12000 },
    { month: 'Feb', sales: 18000 },
    { month: 'Mar', sales: 15000 },
    { month: 'Apr', sales: 25000 },
    { month: 'May', sales: 22000 },
    { month: 'Jun', sales: 32000 },
    { month: 'Jul', sales: 28000 },
    { month: 'Aug', sales: 40000 },
    { month: 'Sep', sales: 35000 },
    { month: 'Oct', sales: 48000 },
    { month: 'Nov', sales: 43000 },
    { month: 'Dec', sales: 55000 },
];

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [orders, setOrders] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const result = await api('admin/stats.php', {
                    auth: true
                });

                setStats(result.stats || result);
                setOrders(result.latest_orders || result.orders || []);
            } catch (err) {
                setError(err.message || 'Could not load dashboard data.');
            } finally {
                setLoading(false);
            }
        }

        loadDashboard();
    }, []);

    const cards = [
        {
            label: 'Total Products',
            value: stats?.total_products ?? 0,
            icon: '📦'
        },
        {
            label: 'Total Orders',
            value: stats?.total_orders ?? 0,
            icon: '🛍️'
        },
        {
            label: 'Total Users',
            value: stats?.total_users ?? 0,
            icon: '👥'
        },
        {
            label: 'Total Revenue',
            value: money(stats?.revenue),
            icon: '💰'
        }
    ];

    return (
        <AdminLayout title="Dashboard">
            <div className="mb-8">
                <h2 className="text-2xl font-black text-slate-800">
                    Welcome, Admin!
                </h2>
                <p className="text-slate-500 mt-1">
                    Here's what's happening with your store.
                </p>
            </div>

            {loading && (
                <p className="text-slate-500 mb-5">
                    Loading dashboard...
                </p>
            )}

            {error && (
                <p className="text-red-600 bg-red-50 p-4 rounded-xl mb-5">
                    {error}
                </p>
            )}

            {/* Statistics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {cards.map(card => (
                    <div
                        key={card.label}
                        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                    >
                        <div className="flex justify-between items-center">
                            <p className="text-slate-500 text-sm font-medium">
                                {card.label}
                            </p>
                            <span className="text-2xl">{card.icon}</span>
                        </div>
                        <h3 className="text-3xl font-black text-slate-800 mt-4">
                            {card.value}
                        </h3>
                    </div>
                ))}
            </div>

            {/* Sales line graph */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mt-8">
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                        Sales Overview
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Monthly sales performance
                    </p>
                </div>

                <div className="w-full h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={salesData}
                            margin={{
                                top: 10,
                                right: 20,
                                left: 10,
                                bottom: 5
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                            />
                            <XAxis dataKey="month" />
                            <YAxis
                                tickFormatter={value =>
                                    `₹${value / 1000}k`
                                }
                            />
                            <Tooltip
                                formatter={value => [
                                    money(value),
                                    'Sales'
                                ]}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="sales"
                                name="Sales"
                                stroke="#2563eb"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <p className="text-xs text-slate-400 mt-3">
                    Demo data for design preview — not actual store sales.
                </p>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mt-8">
                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-xl font-bold text-slate-800">
                        Recent Orders
                    </h2>
                    <Link
                        to="/admin/orders"
                        className="text-blue-600 font-semibold text-sm"
                    >
                        View All →
                    </Link>
                </div>

                {orders.length === 0 ? (
                    <p className="text-slate-500">
                        No recent orders found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b text-slate-500">
                                    <th className="p-3">Order ID</th>
                                    <th className="p-3">Total</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.slice(0, 5).map(order => (
                                    <tr key={order.id} className="border-b">
                                        <td className="p-3">#{order.id}</td>
                                        <td className="p-3">
                                            {money(order.total)}
                                        </td>
                                        <td className="p-3 capitalize">
                                            {order.status}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
