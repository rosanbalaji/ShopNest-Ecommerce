
import { Routes, Route, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import ProductForm from './pages/admin/ProductForm';
import AdminOrders from './pages/admin/Orders';
import OrderDetail from './pages/admin/OrderDetail';
import Users from './pages/admin/Users';

function Layout() {
    return (
        <>
            <Navbar />
            <main className="min-h-[75vh]">
                <Outlet />
            </main>
            <footer className="bg-ink text-slate-300 mt-20">
                <div className="max-w-7xl mx-auto px-4 py-8 flex justify-between text-sm">
                    <span>© {new Date().getFullYear()} ShopNest</span>
                    <span>Thoughtful finds. Simple shopping.</span>
                </div>
            </footer>
        </>
    );
}

export default function App() {
    return (
        <Routes>

            {/* Separate Admin Login - No Customer Navbar */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Customer Website */}
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/checkout"
                    element={<ProtectedRoute><Checkout /></ProtectedRoute>}
                />
                <Route
                    path="/orders"
                    element={<ProtectedRoute><MyOrders /></ProtectedRoute>}
                />
            </Route>

            {/* Admin Panel */}
            <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
            <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
            <Route path="/admin/products/new" element={<AdminRoute><ProductForm /></AdminRoute>} />
            <Route path="/admin/products/edit/:id" element={<AdminRoute><ProductForm /></AdminRoute>} />
            <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
            <Route path="/admin/orders/:id" element={<AdminRoute><OrderDetail /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><Users /></AdminRoute>} />

        </Routes>
    );
}
