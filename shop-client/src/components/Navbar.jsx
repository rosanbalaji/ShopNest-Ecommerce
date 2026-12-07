import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const linkClass = ({ isActive }) =>
  `transition-colors hover:text-brand ${isActive ? 'text-brand font-bold' : 'text-slate-600'}`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const navLinks = (
    <>
      <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
      <NavLink to="/products" className={linkClass} onClick={() => setOpen(false)}>Products</NavLink>
      {user && <NavLink to="/orders" className={linkClass} onClick={() => setOpen(false)}>My Orders</NavLink>}
      {user?.role === 'admin' && <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>Admin</NavLink>}
    </>
  );

  return (
    <header className="sticky top-0 z-30 bg-white/95 border-b border-slate-200 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-black tracking-tight text-brand">
          ShopNest<span className="text-ink">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
          {navLinks}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative p-2 rounded-xl hover:bg-slate-100" aria-label="Shopping cart">
            <ShoppingBag size={21} />
            <span className="absolute -top-1 -right-1 bg-brand text-white text-xs rounded-full px-1.5">{count}</span>
          </Link>
          {user ? (
            <>
              <span className="hidden sm:block text-sm font-semibold">{user.name}</span>
              <button onClick={logout} className="p-2 rounded-xl hover:bg-slate-100" title="Logout" aria-label="Logout">
                <LogOut size={19} />
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-ink text-white rounded-xl px-4 py-2 text-sm font-semibold">Login</Link>
          )}
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            className="md:hidden p-2 rounded-xl hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-3 text-sm font-semibold">
          {navLinks}
        </nav>
      )}
    </header>
  );
}
