// Admin Layout
import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  LayoutDashboard, Package, MapPin, Hotel, Bus, Utensils, Eye, Calendar,
  Users, CreditCard, Star, Gift, BarChart3, Settings, LogOut, Menu, X, Bell, ChevronDown, Ticket
} from 'lucide-react';
import { logout } from '../providers/store';

const navItems = [
  { to: '/admin/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/admin/packages', icon: <Package size={18} />, label: 'Packages' },
  { to: '/admin/destinations', icon: <MapPin size={18} />, label: 'Destinations' },
  { to: '/admin/hotels', icon: <Hotel size={18} />, label: 'Hotels' },
  { to: '/admin/transport', icon: <Bus size={18} />, label: 'Transportation' },
  { to: '/admin/meals', icon: <Utensils size={18} />, label: 'Meals & Food' },
  { to: '/admin/sightseeing', icon: <Eye size={18} />, label: 'Sightseeing' },
  { to: '/admin/bookings', icon: <Calendar size={18} />, label: 'Bookings' },
  { to: '/admin/customers', icon: <Users size={18} />, label: 'Customers' },
  { to: '/admin/payments', icon: <CreditCard size={18} />, label: 'Payments' },
  { to: '/admin/reviews', icon: <Star size={18} />, label: 'Reviews' },
  { to: '/admin/offers', icon: <Ticket size={18} />, label: 'Offers & Coupons' },
  { to: '/admin/reports', icon: <BarChart3 size={18} />, label: 'Reports & Analytics' },
  { to: '/admin/settings', icon: <Settings size={18} />, label: 'Settings' },
];

export function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Link to="/admin/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ color: 'white', fontWeight: 800, fontSize: 18 }}>T</span>
          </div>
          {sidebarOpen && (
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 20, color: 'white', whiteSpace: 'nowrap' }}>
              Travel<span style={{ color: 'var(--accent)' }}>Hub</span>
              <span style={{ display: 'block', fontSize: 10, color: 'var(--admin-sidebar-text)', fontWeight: 400, fontFamily: 'var(--font-sans)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Admin Portal</span>
            </span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        {navItems.map(item => (
          <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
            borderRadius: 'var(--radius)', marginBottom: 2, transition: 'all var(--transition)',
            color: isActive ? 'white' : 'var(--admin-sidebar-text)',
            background: isActive ? 'var(--admin-sidebar-active)' : 'transparent',
            textDecoration: 'none', fontSize: 'var(--text-sm)', fontWeight: isActive ? 600 : 400,
            whiteSpace: 'nowrap',
          })}
            onMouseEnter={e => { if (!e.currentTarget.className.includes('active')) e.currentTarget.style.background = 'var(--admin-sidebar-hover)'; e.currentTarget.style.color = 'white'; }}
            onMouseLeave={e => { const isActive = e.currentTarget.getAttribute('aria-current'); if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--admin-sidebar-text)'; } }}
          >
            <span style={{ flexShrink: 0 }}>{item.icon}</span>
            {sidebarOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 8px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <button onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
          borderRadius: 'var(--radius)', color: '#FCA5A5', background: 'none', border: 'none',
          cursor: 'pointer', fontSize: 'var(--text-sm)', width: '100%', transition: 'all var(--transition)',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,38,38,0.15)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
        >
          <LogOut size={18} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Desktop Sidebar */}
      <aside style={{
        width: sidebarOpen ? 240 : 64, background: 'var(--admin-sidebar-bg)',
        transition: 'width var(--transition-slow)', flexShrink: 0,
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto', overflowX: 'hidden',
      }} className="admin-sidebar-desktop">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {mobileSidebarOpen && (
        <>
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 299 }} onClick={() => setMobileSidebarOpen(false)} />
          <aside style={{ position: 'fixed', left: 0, top: 0, bottom: 0, width: 240, background: 'var(--admin-sidebar-bg)', zIndex: 300, overflowY: 'auto' }}>
            <SidebarContent />
          </aside>
        </>
      )}

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Bar */}
        <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 'var(--z-sticky)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={() => { setSidebarOpen(!sidebarOpen); setMobileSidebarOpen(!mobileSidebarOpen); }} className="btn-icon">
              <Menu size={20} />
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn-icon" style={{ position: 'relative' }}>
              <Bell size={18} />
              <span style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, background: 'var(--error)', borderRadius: '50%' }} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 'var(--radius)', background: 'var(--bg)', cursor: 'pointer' }}>
              <div style={{ width: 28, height: 28, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 12, fontWeight: 700 }}>
                {user?.name?.[0] || 'A'}
              </div>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{user?.name || 'Admin User'}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>Administrator</div>
              </div>
              <ChevronDown size={14} color="var(--text-secondary)" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: '24px', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .admin-sidebar-desktop { display: none !important; }
        }
      `}</style>
    </div>
  );
}

