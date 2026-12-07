
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
    const { login, logout } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setBusy(true);

        try {
            const user = await login(email, password);

            if (user.role !== 'admin') {
                logout();
                setError('Access denied. Admin account required.');
                return;
            }

            navigate('/admin', { replace: true });
        } catch (err) {
            setError(err.message || 'Login failed. Please try again.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl"
            >
                <p className="text-blue-600 font-bold uppercase tracking-widest text-sm">
                    ShopNest Administration
                </p>

                <h1 className="text-3xl font-black mt-3">Admin Login</h1>

                <p className="text-slate-500 mt-2 mb-7">
                    Sign in to manage your store.
                </p>

                <label className="block font-semibold text-sm mb-4">
                    Admin Email
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full border rounded-xl p-3 mt-2"
                        placeholder="Enter admin email"
                    />
                </label>

                <label className="block font-semibold text-sm mb-5">
                    Password
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full border rounded-xl p-3 mt-2"
                        placeholder="Enter password"
                    />
                </label>

                {error && (
                    <p className="text-red-600 text-sm mb-4">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={busy}
                    className="w-full bg-slate-950 text-white rounded-xl p-3 font-bold"
                >
                    {busy ? 'Signing in...' : 'Login as Admin'}
                </button>

                <p className="text-center text-sm mt-6">
                    <Link to="/" className="text-blue-600 font-semibold">
                        Back to Customer Website
                    </Link>
                </p>
            </form>
        </div>
    );
}
