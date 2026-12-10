// Application Router
import { createBrowserRouter, RouterProvider, Navigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CustomerLayout } from '../layout/CustomerLayout';
import { destinations } from '../resources/mockData';
import { useToast } from '../hooks/useToast';

// Customer Pages
import HomePage from '../pages/customer/HomePage';
import PackagesPage from '../pages/customer/PackagesPage';
import PackageDetailPage from '../pages/customer/PackageDetailPage';
import BookingPage from '../pages/customer/BookingPage';
import { CustomerDashboardPage, MyBookingsPage, WishlistPage, NotificationsPage, ProfilePage } from '../pages/customer/CustomerDashboard';

// Auth Pages
import { LoginPage, RegisterPage, AdminLoginPage } from '../pages/auth/AuthPages';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminPackages from '../pages/admin/AdminPackages';
import PackageForm from '../pages/admin/PackageForm';
import {
  AdminBookings, AdminCustomers, AdminPayments, AdminReviews,
  AdminOffers, AdminDestinations, AdminHotels, AdminTransport,
  AdminMeals, AdminSightseeing, AdminReports, AdminSettings
} from '../pages/admin/AdminPages';

// Guards
function RequireAuth({ children }) {
  const { isAuthenticated } = useSelector(s => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function RequireAdmin({ children }) {
  const { isAuthenticated, user } = useSelector(s => s.auth);
  if (!isAuthenticated || user?.role !== 'admin') return <Navigate to="/admin/login" replace />;
  return children;
}

function DestinationsPage() {
  return (
    <CustomerLayout>
      <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', padding: 'var(--space-12) 0', textAlign: 'center', color: 'white', marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--text-5xl)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Explore Destinations</h1>
        <p style={{ opacity: 0.85, fontSize: 'var(--text-lg)' }}>Discover India's most beautiful places</p>
      </div>
      <div className="container" style={{ paddingBottom: 'var(--space-12)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 'var(--space-5)' }}>
          {destinations.map(d => (
            <Link key={d.id} to={`/packages?destination=${d.name}`} style={{ textDecoration: 'none', display: 'block', borderRadius: 'var(--radius-lg)', overflow: 'hidden', position: 'relative', height: 260, transition: 'transform 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img src={d.image} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'var(--space-4)', color: 'white' }}>
                <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{d.name}</h3>
                <p style={{ fontSize: 'var(--text-sm)', opacity: 0.85 }}>{d.state} • {d.packages} Packages • ⭐ {d.rating}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </CustomerLayout>
  );
}

function AboutPage() {
  return (
    <CustomerLayout>
      <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', padding: 'var(--space-12) 0', textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: 'var(--text-5xl)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>About TravelHub</h1>
        <p style={{ opacity: 0.85, fontSize: 'var(--text-lg)', marginTop: 8 }}>Your trusted partner for incredible Indian adventures</p>
      </div>
      <div className="container" style={{ padding: 'var(--space-12) var(--space-6)', maxWidth: 800, margin: '0 auto' }}>
        <div className="card card-padded" style={{ marginBottom: 'var(--space-6)' }}>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>Our Story</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 'var(--text-lg)' }}>TravelHub was founded with a simple mission: to make India's breathtaking destinations accessible to everyone. From the snow-capped peaks of the Himalayas to the sun-kissed beaches of Goa, we craft personalized travel experiences that create lifelong memories.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)', textAlign: 'center' }}>
          {[['5000+', 'Happy Travelers'], ['100+', 'Tour Packages'], ['50+', 'Destinations'], ['10+', 'Years Experience']].slice(0, 3).map(([v, l]) => (
            <div key={l} className="card card-padded">
              <div style={{ fontSize: 40, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>{v}</div>
              <div style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </CustomerLayout>
  );
}

function ContactPage() {
  const toast = useToast();
  return (
    <CustomerLayout>
      <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))', padding: 'var(--space-12) 0', textAlign: 'center', color: 'white' }}>
        <h1 style={{ fontSize: 'var(--text-5xl)', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Contact Us</h1>
        <p style={{ opacity: 0.85, fontSize: 'var(--text-lg)', marginTop: 8 }}>We're here to help plan your perfect trip</p>
      </div>
      <div className="container" style={{ padding: 'var(--space-12) var(--space-6)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', maxWidth: 900, margin: '0 auto' }}>
          <div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: 'var(--space-5)' }}>Get In Touch</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {[['📍', 'Address', '123 TravelHub Tower, Connaught Place, New Delhi — 110001'], ['📞', 'Phone', '+91 98765 00000'], ['📧', 'Email', 'hello@travelhub.com'], ['🕐', 'Hours', 'Mon-Sat: 9AM — 6PM IST']].map(([icon, label, value]) => (
                <div key={label} style={{ display: 'flex', gap: 12 }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <div><div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{label}</div><div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{value}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card card-padded">
            <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-4)' }}>Send a Message</h3>
            <form onSubmit={e => { e.preventDefault(); toast.success('Message sent! We\'ll respond within 24 hours.'); }} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <input className="form-input" placeholder="Your Name" required />
              <input className="form-input" type="email" placeholder="Email Address" required />
              <input className="form-input" placeholder="Subject" />
              <textarea className="form-input" rows={4} placeholder="Your message..." required />
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}

export function AppRouter() {
  const router = createBrowserRouter([
    // Customer Routes
    { path: '/', element: <HomePage /> },
    { path: '/packages', element: <PackagesPage /> },
    { path: '/packages/:id', element: <PackageDetailPage /> },
    { path: '/booking/:id', element: <RequireAuth><BookingPage /></RequireAuth> },
    { path: '/destinations', element: <DestinationsPage /> },
    { path: '/about', element: <AboutPage /> },
    { path: '/contact', element: <ContactPage /> },

    // Auth
    { path: '/login', element: <LoginPage /> },
    { path: '/register', element: <RegisterPage /> },
    { path: '/admin/login', element: <AdminLoginPage /> },

    // Customer Dashboard
    { path: '/customer/dashboard', element: <RequireAuth><CustomerDashboardPage /></RequireAuth> },
    { path: '/customer/bookings', element: <RequireAuth><MyBookingsPage /></RequireAuth> },
    { path: '/customer/wishlist', element: <WishlistPage /> },
    { path: '/customer/notifications', element: <RequireAuth><NotificationsPage /></RequireAuth> },
    { path: '/customer/profile', element: <RequireAuth><ProfilePage /></RequireAuth> },
    { path: '/customer/reviews', element: <RequireAuth><NotificationsPage /></RequireAuth> },

    // Admin Routes
    { path: '/admin/dashboard', element: <RequireAdmin><AdminDashboard /></RequireAdmin> },
    { path: '/admin/packages', element: <RequireAdmin><AdminPackages /></RequireAdmin> },
    { path: '/admin/packages/create', element: <RequireAdmin><PackageForm /></RequireAdmin> },
    { path: '/admin/packages/edit/:id', element: <RequireAdmin><PackageForm /></RequireAdmin> },
    { path: '/admin/destinations', element: <RequireAdmin><AdminDestinations /></RequireAdmin> },
    { path: '/admin/hotels', element: <RequireAdmin><AdminHotels /></RequireAdmin> },
    { path: '/admin/transport', element: <RequireAdmin><AdminTransport /></RequireAdmin> },
    { path: '/admin/meals', element: <RequireAdmin><AdminMeals /></RequireAdmin> },
    { path: '/admin/sightseeing', element: <RequireAdmin><AdminSightseeing /></RequireAdmin> },
    { path: '/admin/bookings', element: <RequireAdmin><AdminBookings /></RequireAdmin> },
    { path: '/admin/customers', element: <RequireAdmin><AdminCustomers /></RequireAdmin> },
    { path: '/admin/payments', element: <RequireAdmin><AdminPayments /></RequireAdmin> },
    { path: '/admin/reviews', element: <RequireAdmin><AdminReviews /></RequireAdmin> },
    { path: '/admin/offers', element: <RequireAdmin><AdminOffers /></RequireAdmin> },
    { path: '/admin/reports', element: <RequireAdmin><AdminReports /></RequireAdmin> },
    { path: '/admin/settings', element: <RequireAdmin><AdminSettings /></RequireAdmin> },

    // Catch-all
    { path: '*', element: <Navigate to="/" replace /> },
  ]);

  return <RouterProvider router={router} />;
}

