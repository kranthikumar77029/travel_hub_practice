// Customer Dashboard + My Bookings + Wishlist + Profile + Notifications
import { useState } from 'react';
import { NavLink, Link, useNavigate, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { LayoutDashboard, Package, Heart, Bell, Star, User, LogOut, Menu, X, MapPin, Clock, ChevronRight } from 'lucide-react';
import { logout, toggleWishlist } from '../../providers/store';
import { StatusBadge, EmptyState, RatingStars } from '../../components/common/index';
import { bookings, packages } from '../../resources/mockData';
import { useToast } from '../../hooks/useToast';

const sidebarItems = [
  { to: '/customer/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
  { to: '/packages', icon: <Package size={18} />, label: 'Explore Packages' },
  { to: '/customer/bookings', icon: <Package size={18} />, label: 'My Bookings' },
  { to: '/customer/wishlist', icon: <Heart size={18} />, label: 'Wishlist' },
  { to: '/customer/notifications', icon: <Bell size={18} />, label: 'Notifications' },
  { to: '/customer/reviews', icon: <Star size={18} />, label: 'My Reviews' },
  { to: '/customer/profile', icon: <User size={18} />, label: 'Profile Settings' },
];

export function CustomerDashboardLayout({ children }) {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Mobile overlay */}
      {sidebarOpen && <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 199 }} onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside style={{
        width: 240, background: 'var(--surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', flexShrink: 0,
        position: 'sticky', top: 0, height: '100vh', overflowY: 'auto',
      }} className="customer-sidebar">
        <div style={{ padding: 'var(--space-5) var(--space-4)', borderBottom: '1px solid var(--border)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-5)' }}>
            <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 800, fontSize: 16 }}>T</span>
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>Travel<span style={{ color: 'var(--accent)' }}>Hub</span></span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 42, height: 42, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 18 }}>
              {user?.name?.[0] || 'U'}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{user?.name || 'Guest User'}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{user?.email || ''}</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: 'var(--space-3) var(--space-2)' }}>
          {sidebarItems.map(item => (
            <NavLink key={item.to} to={item.to} end={item.to === '/customer/dashboard'} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              borderRadius: 'var(--radius)', marginBottom: 2, textDecoration: 'none',
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              background: isActive ? 'var(--primary-light)' : 'transparent',
              fontWeight: isActive ? 600 : 400, fontSize: 'var(--text-sm)',
              transition: 'all var(--transition)',
            })}>
              {item.icon}{item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: 'var(--space-3) var(--space-2)', borderTop: '1px solid var(--border)' }}>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 'var(--radius)', color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-sm)', width: '100%' }}>
            <LogOut size={18} />Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, padding: 'var(--space-6)', overflowX: 'hidden' }}>
        {children || <Outlet />}
      </main>

      <style>{`
        @media (max-width: 768px) {
          .customer-sidebar { position: fixed; left: 0; top: 0; bottom: 0; z-index: 200; transform: ${sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'}; transition: transform 0.3s ease; }
        }
      `}</style>
    </div>
  );
}

export function CustomerDashboardPage() {
  const { user } = useSelector(s => s.auth);
  const userBookings = bookings.slice(0, 4);
  const upcoming = userBookings.filter(b => b.bookingStatus === 'confirmed');
  const completed = userBookings.filter(b => b.bookingStatus === 'completed');
  const cancelled = userBookings.filter(b => b.bookingStatus === 'cancelled');

  return (
    <CustomerDashboardLayout>
      <div>
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Welcome back, {user?.name?.split(' ')[0] || 'Explorer'}! 👋</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>Here's your travel summary</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          {[
            { label: 'Total Bookings', value: userBookings.length, color: 'var(--primary)', bg: 'var(--primary-light)' },
            { label: 'Upcoming Trips', value: upcoming.length, color: 'var(--success)', bg: 'var(--success-bg)' },
            { label: 'Completed', value: completed.length, color: '#7C3AED', bg: '#EDE9FE' },
            { label: 'Cancelled', value: cancelled.length, color: 'var(--error)', bg: 'var(--error-bg)' },
          ].map(stat => (
            <div key={stat.label} className="card card-padded" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: stat.color, fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Upcoming Trips */}
        {upcoming.length > 0 && (
          <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
            <div className="card-header">
              <h2 className="card-title">Upcoming Trips</h2>
              <Link to="/customer/bookings" style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)', fontWeight: 600 }}>View All</Link>
            </div>
            <div style={{ padding: 'var(--space-5)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
              {upcoming.map(b => {
                const pkg = packages.find(p => p.id === b.packageId);
                return (
                  <div key={b.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                    {pkg && <img src={pkg.image} alt="" style={{ width: '100%', height: 140, objectFit: 'cover' }} />}
                    <div style={{ padding: 'var(--space-4)' }}>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-base)', marginBottom: 4 }}>{b.packageName}</div>
                      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} />{b.destination}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} />{b.travelDate}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--space-3)' }}>
                        <StatusBadge status={b.bookingStatus} />
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>₹{b.totalAmount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Recent Bookings */}
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Recent Bookings</h2>
            <Link to="/customer/bookings" style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)', fontWeight: 600 }}>View All <ChevronRight size={14} style={{ display: 'inline' }} /></Link>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead><tr><th>Booking ID</th><th>Package</th><th>Travel Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {userBookings.map(b => (
                  <tr key={b.id}>
                    <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{b.id}</td>
                    <td>{b.packageName}</td>
                    <td>{b.travelDate}</td>
                    <td style={{ fontWeight: 700 }}>₹{b.totalAmount.toLocaleString('en-IN')}</td>
                    <td><StatusBadge status={b.bookingStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </CustomerDashboardLayout>
  );
}

export function MyBookingsPage() {
  const [filter, setFilter] = useState('all');
  const toast = useToast();

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.bookingStatus === filter);

  return (
    <CustomerDashboardLayout>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>My Bookings</h1>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
          {['all', 'confirmed', 'pending', 'completed', 'cancelled'].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>
              {f === 'all' ? 'All Bookings' : f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No bookings found" description="Start exploring our packages to plan your next trip!" action={<Link to="/packages" className="btn btn-primary">Explore Packages</Link>} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {filtered.map(b => {
              const pkg = packages.find(p => p.id === b.packageId);
              return (
                <div key={b.id} className="card" style={{ display: 'flex', gap: 'var(--space-5)', flexWrap: 'wrap', padding: 'var(--space-5)' }}>
                  {pkg && <img src={pkg.image} alt="" style={{ width: 160, height: 120, objectFit: 'cover', borderRadius: 'var(--radius)', flexShrink: 0 }} />}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 2 }}>{b.id}</div>
                        <div style={{ fontWeight: 800, fontSize: 'var(--text-lg)', marginBottom: 4 }}>{b.packageName}</div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                          <span><MapPin size={12} style={{ display: 'inline' }} /> {b.destination}</span>
                          <span><Clock size={12} style={{ display: 'inline' }} /> {b.travelDate}</span>
                          <span>👥 {b.adults + b.children} travellers</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 800, fontSize: 'var(--text-xl)', color: 'var(--primary)', marginBottom: 4 }}>₹{b.totalAmount.toLocaleString('en-IN')}</div>
                        <StatusBadge status={b.bookingStatus} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
                      <StatusBadge status={b.paymentStatus} />
                      <span style={{ flex: 1 }} />
                      <button className="btn btn-outline btn-sm" onClick={() => toast.info(`Downloading invoice for ${b.id}`)}>📄 Invoice</button>
                      {b.bookingStatus !== 'cancelled' && b.bookingStatus !== 'completed' && (
                        <button className="btn btn-danger btn-sm" onClick={() => toast.warning('Cancellation request submitted')}>Cancel</button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </CustomerDashboardLayout>
  );
}

export function WishlistPage() {
  const wishlist = useSelector(s => s.wishlist.items);
  const dispatch = useDispatch();
  const toast = useToast();

  return (
    <CustomerDashboardLayout>
      <div>
        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-6)' }}>My Wishlist</h1>
        {wishlist.length === 0 ? (
          <EmptyState
            icon={<Heart size={48} />}
            title="Your wishlist is empty"
            description="Browse packages and add your favorites to wishlist"
            action={<Link to="/packages" className="btn btn-primary">Explore Packages</Link>}
          />
        ) : (
          <div className="grid-3">
            {wishlist.map(pkg => (
              <div key={pkg.id} className="card" style={{ transition: 'transform var(--transition)' }}>
                <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                  <img src={pkg.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button onClick={() => { dispatch(toggleWishlist(pkg)); toast.info('Removed from wishlist'); }} style={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', border: 'none', cursor: 'pointer' }}>
                    <Heart size={14} fill="var(--error)" color="var(--error)" />
                  </button>
                </div>
                <div style={{ padding: 'var(--space-4)' }}>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={12} />{pkg.destination}</div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', marginBottom: 8 }}>{pkg.name}</div>
                  <RatingStars rating={pkg.rating} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                    <div>
                      <div style={{ fontSize: 'var(--text-xl)', fontWeight: 800, color: 'var(--primary)' }}>₹{pkg.adultPrice.toLocaleString('en-IN')}</div>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>per person</div>
                    </div>
                    <Link to={`/packages/${pkg.id}`} className="btn btn-primary btn-sm">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </CustomerDashboardLayout>
  );
}

export function NotificationsPage() {
  const notifications = [
    { id: 1, type: 'success', title: 'Booking Confirmed!', message: 'Your Manali Adventure booking (TH-001) has been confirmed.', time: '2 hours ago' },
    { id: 2, type: 'info', title: 'Payment Received', message: 'Payment of ₹40,000 received for TH-001.', time: '2 hours ago' },
    { id: 3, type: 'warning', title: 'Trip Reminder', message: 'Your Goa Beach Paradise trip is in 7 days. Pack your bags!', time: '1 day ago' },
    { id: 4, type: 'info', title: 'Special Offer', message: 'Get 20% off on Kashmir packages. Use code WINTER20.', time: '3 days ago' },
    { id: 5, type: 'success', title: 'Review Approved', message: 'Your review for Manali Adventure has been published.', time: '5 days ago' },
  ];
  const colors = { success: 'var(--success)', info: 'var(--info)', warning: 'var(--warning)', error: 'var(--error)' };

  return (
    <CustomerDashboardLayout>
      <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-6)' }}>Notifications</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {notifications.map(n => (
          <div key={n.id} className="card" style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-4)', borderLeft: `4px solid ${colors[n.type]}` }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{n.title}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{n.message}</div>
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{n.time}</div>
          </div>
        ))}
      </div>
    </CustomerDashboardLayout>
  );
}

export function ProfilePage() {
  const { user } = useSelector(s => s.auth);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: '', bio: '' });
  const toast = useToast();

  return (
    <CustomerDashboardLayout>
      <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-6)' }}>Profile Settings</h1>
      <div className="card card-padded" style={{ maxWidth: 640 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)', marginBottom: 'var(--space-6)', paddingBottom: 'var(--space-6)', borderBottom: '1px solid var(--divider)' }}>
          <div style={{ width: 72, height: 72, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 28 }}>{(user?.name || 'U')[0]}</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>{user?.name}</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{user?.email}</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          {[['Full Name', 'name', 'text'], ['Email', 'email', 'email'], ['Phone', 'phone', 'tel'], ['Address', 'address', 'text']].map(([label, key, type]) => (
            <div key={key} className="form-group" style={{ gridColumn: key === 'address' ? '1 / -1' : undefined }}>
              <label className="form-label">{label}</label>
              <input className="form-input" type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
            </div>
          ))}
        </div>
        <button className="btn btn-primary" style={{ marginTop: 'var(--space-5)' }} onClick={() => toast.success('Profile updated successfully!')}>Save Changes</button>
      </div>
    </CustomerDashboardLayout>
  );
}

