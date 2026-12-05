// Customer layout
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Menu, X, Heart, User, LogOut, Package, Bell } from 'lucide-react';
import { logout } from '../providers/store';

export function CustomerHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { isAuthenticated, user } = useSelector(s => s.auth);
  const wishlist = useSelector(s => s.wishlist.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/packages', label: 'Explore Packages' },
    { to: '/destinations', label: 'Destinations' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setUserMenuOpen(false);
  };

  return (
    <header style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 'var(--z-sticky)', boxShadow: 'var(--shadow-sm)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontWeight: 800, fontSize: 18, fontFamily: 'var(--font-heading)' }}>T</span>
          </div>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 22, color: 'var(--primary)', letterSpacing: '-0.5px' }}>Travel<span style={{ color: 'var(--accent)' }}>Hub</span></span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="desktop-nav">
          {navLinks.map(link => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} style={({ isActive }) => ({
              padding: '8px 14px', borderRadius: 'var(--radius)', fontSize: 'var(--text-sm)', fontWeight: 500,
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              background: isActive ? 'var(--primary-light)' : 'transparent',
              transition: 'all var(--transition)',
            })}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link to="/customer/wishlist" style={{ position: 'relative', padding: 8, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span style={{ position: 'absolute', top: 2, right: 2, background: 'var(--error)', color: 'white', borderRadius: '50%', width: 16, height: 16, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                {wishlist.length}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setUserMenuOpen(!userMenuOpen)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', borderRadius: 'var(--radius)', background: 'var(--primary-light)', color: 'var(--primary)', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                <User size={16} />
                {user?.name?.split(' ')[0]}
              </button>
              {userMenuOpen && (
                <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: 8, background: 'var(--surface)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)', minWidth: 180, zIndex: 200 }}>
                  <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{user?.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{user?.email}</div>
                  </div>
                  {[
                    { to: '/customer/dashboard', icon: <User size={15} />, label: 'Dashboard' },
                    { to: '/customer/bookings', icon: <Package size={15} />, label: 'My Bookings' },
                    { to: '/customer/wishlist', icon: <Heart size={15} />, label: 'Wishlist' },
                    { to: '/customer/notifications', icon: <Bell size={15} />, label: 'Notifications' },
                  ].map(item => (
                    <Link key={item.to} to={item.to} onClick={() => setUserMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: 'var(--text-primary)', fontSize: 'var(--text-sm)', transition: 'background var(--transition)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-hover)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {item.icon}{item.label}
                    </Link>
                  ))}
                  <div style={{ borderTop: '1px solid var(--border)' }}>
                    <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: 'var(--error)', fontSize: 'var(--text-sm)', width: '100%', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <LogOut size={15} />Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}

          <button className="btn-icon mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} style={{ display: 'none' }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: 'var(--space-4)' }}>
          {navLinks.map(link => (
            <NavLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)}
              style={({ isActive }) => ({
                display: 'block', padding: '10px 14px', borderRadius: 'var(--radius)', marginBottom: 4,
                color: isActive ? 'var(--primary)' : 'var(--text-primary)',
                background: isActive ? 'var(--primary-light)' : 'transparent', fontWeight: 500,
              })}>
              {link.label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

export function CustomerFooter() {
  return (
    <footer style={{ background: 'var(--admin-sidebar-bg)', color: '#94A3B8', padding: 'var(--space-12) 0 var(--space-6)', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-8)', marginBottom: 'var(--space-8)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-4)' }}>
              <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontWeight: 800, fontSize: 16 }}>T</span>
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 20, color: 'white' }}>Travel<span style={{ color: 'var(--accent)' }}>Hub</span></span>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7, maxWidth: 260 }}>Your trusted travel partner for incredible Indian adventures. Crafting memories, one journey at a time.</p>
          </div>
          {[
            { title: 'Quick Links', links: ['Home', 'Explore Packages', 'Destinations', 'About Us', 'Contact'] },
            { title: 'Destinations', links: ['Manali', 'Goa', 'Kashmir', 'Kerala', 'Jaipur'] },
            { title: 'Support', links: ['Help Center', 'Booking Policy', 'Cancellation Policy', 'Privacy Policy', 'Terms of Service'] },
          ].map(section => (
            <div key={section.title}>
              <h4 style={{ color: 'white', fontWeight: 600, marginBottom: 'var(--space-4)', fontSize: 'var(--text-base)' }}>{section.title}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {section.links.map(l => <li key={l}><a href="#" style={{ fontSize: 'var(--text-sm)', color: '#94A3B8', transition: 'color var(--transition)' }} onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = '#94A3B8'}>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <p style={{ fontSize: 'var(--text-sm)' }}>© 2025 TravelHub. All rights reserved.</p>
          <p style={{ fontSize: 'var(--text-sm)' }}>Made with ❤️ for Indian travelers</p>
        </div>
      </div>
    </footer>
  );
}

export function CustomerLayout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <CustomerHeader />
      <main style={{ flex: 1 }}>{children}</main>
      <CustomerFooter />
    </div>
  );
}

