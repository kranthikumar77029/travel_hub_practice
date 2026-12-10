// Auth Pages - Login & Register
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Eye, EyeOff } from 'lucide-react';
import { login } from '../../providers/store';
import { useToast } from '../../hooks/useToast';

function AuthLayout({ children, title, subtitle, image }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left - Form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)', background: 'var(--surface)' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-8)' }}>
            <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'white', fontWeight: 800, fontSize: 18 }}>T</span>
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 22, color: 'var(--primary)' }}>Travel<span style={{ color: 'var(--accent)' }}>Hub</span></span>
          </Link>
          <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 8 }}>{title}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-6)', fontSize: 'var(--text-base)' }}>{subtitle}</p>
          {children}
        </div>
      </div>

      {/* Right - Image */}
      <div style={{ position: 'relative', overflow: 'hidden' }} className="auth-image-panel">
        <img src={image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(23,105,170,0.75), rgba(10,20,60,0.5))' }} />
        <div style={{ position: 'absolute', bottom: 48, left: 48, right: 48, color: 'white' }}>
          <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-heading)', marginBottom: 8 }}>
            "Every journey begins with a single step"
          </div>
          <div style={{ fontSize: 'var(--text-sm)', opacity: 0.8 }}>Discover India's most beautiful destinations with TravelHub</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .auth-image-panel { display: none; }
          div[style*="gridTemplateColumns: '1fr 1fr'"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill in all fields'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    dispatch(login({ name: 'Arjun Sharma', email: form.email, phone: '+91 98765 43210', role: 'customer' }));
    toast.success('Welcome back! 🎉');
    navigate('/customer/dashboard');
    setLoading(false);
  };

  const demoLogin = () => {
    setForm({ email: 'arjun@example.com', password: 'demo123' });
  };

  return (
    <AuthLayout title="Welcome back!" subtitle="Sign in to manage your bookings and explore packages." image="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=80">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <div style={{ position: 'relative' }}>
            <input className="form-input" type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} style={{ paddingRight: 44 }} />
            <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <a href="#" style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)' }}>Forgot Password?</a>
        </div>
        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
          {loading ? '⏳ Signing in...' : 'Sign In'}
        </button>
        <button type="button" className="btn btn-outline" onClick={demoLogin}>Use Demo Credentials</button>
      </form>
      <p style={{ textAlign: 'center', marginTop: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
        Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create one free</Link>
      </p>
      <div style={{ marginTop: 'var(--space-5)', paddingTop: 'var(--space-5)', borderTop: '1px solid var(--divider)', textAlign: 'center' }}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>Admin? <Link to="/admin/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Admin Portal →</Link></p>
      </div>
    </AuthLayout>
  );
}

export function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast.error('Please fill all required fields'); return; }
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    dispatch(login({ name: form.name, email: form.email, phone: form.phone, role: 'customer' }));
    toast.success('Account created! Welcome to TravelHub! 🎉');
    navigate('/customer/dashboard');
    setLoading(false);
  };

  return (
    <AuthLayout title="Create account" subtitle="Join TravelHub and explore incredible India." image="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=80">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {[['Full Name', 'name', 'text', 'Your full name'], ['Email', 'email', 'email', 'you@example.com'], ['Phone', 'phone', 'tel', '+91 XXXXX XXXXX'], ['Password', 'password', showPass ? 'text' : 'password', '••••••••'], ['Confirm Password', 'confirm', showPass ? 'text' : 'password', '••••••••']].map(([label, key, type, placeholder]) => (
          <div className="form-group" key={key}>
            <label className="form-label">{label} {key !== 'phone' && <span style={{ color: 'var(--error)' }}>*</span>}</label>
            <input className="form-input" type={type} placeholder={placeholder} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
          </div>
        ))}
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <input type="checkbox" style={{ accentColor: 'var(--primary)' }} required />
          I agree to the <a href="#" style={{ color: 'var(--primary)' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--primary)' }}>Privacy Policy</a>
        </label>
        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
          {loading ? '⏳ Creating account...' : 'Create Account'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link>
      </p>
    </AuthLayout>
  );
}

export function AdminLoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    dispatch(login({ name: 'Admin User', email: form.email, role: 'admin' }));
    toast.success('Welcome to Admin Portal!');
    navigate('/admin/dashboard');
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--admin-sidebar-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)' }}>
      <div style={{ width: '100%', maxWidth: 420, background: 'var(--surface)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xl)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
          <div style={{ width: 56, height: 56, background: 'var(--primary)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)' }}>
            <span style={{ color: 'white', fontWeight: 800, fontSize: 24 }}>T</span>
          </div>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 4 }}>Admin Portal</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>TravelHub Administration</p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Admin Email</label>
            <input className="form-input" type="email" placeholder="admin@travelhub.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? '⏳ Signing in...' : 'Sign In to Admin'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => { setForm({ email: 'admin@travelhub.com', password: 'admin123' }); }} style={{ textAlign: 'center' }}>
            Use Demo Admin Credentials
          </button>
        </form>
        <div style={{ marginTop: 'var(--space-5)', textAlign: 'center' }}>
          <Link to="/" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>← Back to Main Site</Link>
        </div>
      </div>
    </div>
  );
}

