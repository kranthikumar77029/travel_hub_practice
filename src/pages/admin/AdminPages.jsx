// Admin - Bookings, Customers, Payments, Reviews, Offers, Destinations, Hotels, Transport, Meals, Sightseeing, Reports, Settings

import { useState } from 'react';
import { AdminLayout } from '../../layout/AdminLayout';
import { SearchBar, StatusBadge, Pagination, Breadcrumb, ConfirmDialog, KpiCard, Modal } from '../../components/common/index';
import { bookings, customers, packages, reviews, offers, destinations, hotels, vehicles, revenueData, popularDestinationsData } from '../../resources/mockData';
import { useToast } from '../../hooks/useToast';
import { Eye, Edit2, Trash2, Plus, CheckCircle, XCircle, Download, Users, Calendar, DollarSign, Package, BarChart3, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

// ========== BOOKINGS ==========
export function AdminBookings() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [viewBooking, setViewBooking] = useState(null);
  const toast = useToast();

  const filtered = bookings.filter(b => {
    const matchSearch = b.id.includes(search) || b.packageName.toLowerCase().includes(search.toLowerCase()) || b.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.bookingStatus === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: <Calendar size={22} />, color: '#1769AA', bg: '#E3F0FB' },
    { label: 'Confirmed', value: bookings.filter(b => b.bookingStatus === 'confirmed').length, icon: <CheckCircle size={22} />, color: '#16A34A', bg: '#DCFCE7' },
    { label: 'Pending', value: bookings.filter(b => b.bookingStatus === 'pending').length, icon: <Calendar size={22} />, color: '#F59E0B', bg: '#FEF3C7' },
    { label: 'Revenue', value: `₹${(bookings.filter(b => b.paymentStatus === 'paid').reduce((s, b) => s + b.totalAmount, 0) / 1000).toFixed(0)}K`, icon: <DollarSign size={22} />, color: '#16A34A', bg: '#DCFCE7' },
  ];

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Bookings' }]} />
      <div className="page-header"><h1 className="page-title">Booking Management</h1></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        {stats.map(s => <KpiCard key={s.label} {...s} />)}
      </div>

      <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="filter-bar">
          <SearchBar placeholder="Search bookings..." value={search} onChange={setSearch} />
          <select className="form-input" style={{ flex: '0 1 160px' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            {['confirmed', 'pending', 'completed', 'cancelled'].map(s => <option key={s} style={{ textTransform: 'capitalize' }}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr><th>Booking ID</th><th>Customer</th><th>Package</th><th>Travel Date</th><th>Travellers</th><th>Amount</th><th>Payment</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 'var(--text-sm)' }}>{b.id}</td>
                  <td><div style={{ fontSize: 'var(--text-sm)' }}>{customers.find(c => c.id === b.customerId)?.name || 'N/A'}</div></td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{b.packageName}</td>
                  <td style={{ fontSize: 'var(--text-sm)', whiteSpace: 'nowrap' }}>{b.travelDate}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{b.adults + b.children}</td>
                  <td style={{ fontWeight: 700 }}>₹{b.totalAmount.toLocaleString('en-IN')}</td>
                  <td><StatusBadge status={b.paymentStatus} /></td>
                  <td><StatusBadge status={b.bookingStatus} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon btn-sm" onClick={() => setViewBooking(b)} title="View"><Eye size={15} /></button>
                      {b.bookingStatus === 'pending' && <button className="btn-icon btn-sm" onClick={() => toast.success(`Booking ${b.id} confirmed!`)} title="Confirm"><CheckCircle size={15} color="var(--success)" /></button>}
                      {b.bookingStatus !== 'cancelled' && b.bookingStatus !== 'completed' && <button className="btn-icon btn-sm" onClick={() => toast.warning('Booking cancelled')} title="Cancel"><XCircle size={15} color="var(--error)" /></button>}
                      <button className="btn-icon btn-sm" onClick={() => toast.info('Downloading invoice...')} title="Invoice"><Download size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!viewBooking} onClose={() => setViewBooking(null)} title={`Booking Details — ${viewBooking?.id}`} size="lg">
        {viewBooking && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
            {[['Package', viewBooking.packageName], ['Destination', viewBooking.destination], ['Travel Date', viewBooking.travelDate], ['Adults', viewBooking.adults], ['Children', viewBooking.children], ['Amount', `₹${viewBooking.totalAmount.toLocaleString('en-IN')}`], ['Payment Method', viewBooking.paymentMethod], ['Transaction ID', viewBooking.transactionId], ['Booking Status', viewBooking.bookingStatus], ['Payment Status', viewBooking.paymentStatus], ['Booked On', viewBooking.createdAt]].map(([l, v]) => (
              <div key={l}><div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 2 }}>{l}</div><div style={{ fontWeight: 600 }}>{v}</div></div>
            ))}
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}

// ========== CUSTOMERS ==========
export function AdminCustomers() {
  const [search, setSearch] = useState('');
  const toast = useToast();

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Customers' }]} />
      <div className="page-header">
        <div><h1 className="page-title">Customer Management</h1><p className="page-subtitle">{customers.length} registered customers</p></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        <KpiCard icon={<Users size={22} />} label="Total Customers" value={customers.length} color="#1769AA" bg="#E3F0FB" />
        <KpiCard icon={<Users size={22} />} label="Active" value={customers.filter(c => c.status === 'active').length} color="#16A34A" bg="#DCFCE7" />
        <KpiCard icon={<DollarSign size={22} />} label="Total Revenue" value={`₹${(customers.reduce((s, c) => s + c.totalSpending, 0) / 1000).toFixed(0)}K`} color="#7C3AED" bg="#EDE9FE" />
      </div>

      <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
        <SearchBar placeholder="Search customers..." value={search} onChange={setSearch} />
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Customer</th><th>Email</th><th>Phone</th><th>Registered</th><th>Bookings</th><th>Total Spent</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>{c.name[0]}</div>
                      <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{c.email}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{c.phone}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{c.registeredAt}</td>
                  <td style={{ fontWeight: 700 }}>{c.totalBookings}</td>
                  <td style={{ fontWeight: 700 }}>₹{c.totalSpending.toLocaleString('en-IN')}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon btn-sm" onClick={() => toast.info(`Viewing ${c.name}`)}><Eye size={15} /></button>
                      <button className="btn-icon btn-sm" onClick={() => toast.warning(`${c.name} deactivated`)} style={{ color: 'var(--error)' }}><XCircle size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

// ========== PAYMENTS ==========
export function AdminPayments() {
  const [search, setSearch] = useState('');
  const toast = useToast();
  const paymentBookings = bookings.filter(b => b.paymentStatus !== null);

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Payments' }]} />
      <div className="page-header"><h1 className="page-title">Payment Management</h1></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        <KpiCard label="Total Transactions" value={bookings.length} icon={<DollarSign size={22} />} color="#1769AA" bg="#E3F0FB" />
        <KpiCard label="Paid" value={bookings.filter(b => b.paymentStatus === 'paid').length} icon={<CheckCircle size={22} />} color="#16A34A" bg="#DCFCE7" />
        <KpiCard label="Pending" value={bookings.filter(b => b.paymentStatus === 'pending').length} icon={<DollarSign size={22} />} color="#F59E0B" bg="#FEF3C7" />
        <KpiCard label="Refunded" value={bookings.filter(b => b.paymentStatus === 'refunded').length} icon={<DollarSign size={22} />} color="#DC2626" bg="#FEE2E2" />
      </div>

      <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
        <SearchBar placeholder="Search by transaction ID or booking ID..." value={search} onChange={setSearch} />
      </div>

      <div className="card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Transaction ID</th><th>Booking ID</th><th>Customer</th><th>Method</th><th>Amount</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700, fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{b.transactionId}</td>
                  <td style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 'var(--text-sm)' }}>{b.id}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{customers.find(c => c.id === b.customerId)?.name}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{b.paymentMethod}</td>
                  <td style={{ fontWeight: 700 }}>₹{b.totalAmount.toLocaleString('en-IN')}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{b.createdAt}</td>
                  <td><StatusBadge status={b.paymentStatus} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn-icon btn-sm" onClick={() => toast.info('Viewing payment details')}><Eye size={15} /></button>
                      {b.paymentStatus === 'paid' && b.bookingStatus === 'cancelled' && (
                        <button className="btn-icon btn-sm" onClick={() => toast.success('Refund initiated!')} style={{ color: 'var(--warning)' }}>↩</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

// ========== REVIEWS ==========
export function AdminReviews() {
  const [filter, setFilter] = useState('all');
  const toast = useToast();

  const filtered = filter === 'all' ? reviews : reviews.filter(r => r.status === filter);

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Reviews' }]} />
      <div className="page-header"><h1 className="page-title">Review Management</h1></div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 'var(--space-5)' }}>
        {['all', 'approved', 'pending', 'rejected'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>{f}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {filtered.map(r => (
          <div key={r.id} className="card card-padded">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-5)', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>{r.customerName[0]}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{r.customerName}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{r.packageName} • {r.date}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
                  {[1,2,3,4,5].map(i => <span key={i} style={{ color: i <= r.rating ? '#F59E0B' : 'var(--border-dark)' }}>★</span>)}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.comment}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', alignItems: 'flex-end' }}>
                <StatusBadge status={r.status} />
                <div style={{ display: 'flex', gap: 8 }}>
                  {r.status !== 'approved' && <button className="btn btn-success btn-xs" onClick={() => toast.success('Review approved!')}>Approve</button>}
                  {r.status !== 'rejected' && <button className="btn btn-danger btn-xs" onClick={() => toast.warning('Review rejected')}>Reject</button>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

// ========== OFFERS ==========
export function AdminOffers() {
  const toast = useToast();
  const [showCreate, setShowCreate] = useState(false);

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Offers & Coupons' }]} />
      <div className="page-header">
        <h1 className="page-title">Offers & Coupons</h1>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}><Plus size={18} /> Create Offer</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
        {offers.map(o => (
          <div key={o.id} className="card card-padded">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
              <div>
                <div style={{ background: 'var(--primary)', color: 'white', display: 'inline-block', padding: '4px 14px', borderRadius: 'var(--radius-full)', fontWeight: 800, fontSize: 'var(--text-base)', letterSpacing: '0.08em', marginBottom: 8 }}>{o.code}</div>
                <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--accent)' }}>{o.type === 'percentage' ? `${o.discount}% OFF` : `₹${o.discount} OFF`}</div>
              </div>
              <StatusBadge status={o.status} />
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>{o.description}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', borderTop: '1px solid var(--divider)', paddingTop: 'var(--space-3)' }}>
              <span>Min Booking: ₹{o.minBookingAmount.toLocaleString('en-IN')}</span>
              <span>Valid until: {o.validUntil}</span>
              <span>Used: {o.usageCount} / {o.maxUsage} times</span>
              <div style={{ background: 'var(--divider)', borderRadius: 'var(--radius-full)', height: 4, marginTop: 4 }}>
                <div style={{ background: 'var(--primary)', height: '100%', width: `${(o.usageCount / o.maxUsage) * 100}%`, borderRadius: 'var(--radius-full)' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 'var(--space-4)' }}>
              <button className="btn btn-outline btn-sm" onClick={() => toast.info('Edit offer')}><Edit2 size={13} /> Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => toast.warning('Offer deactivated')}><XCircle size={13} /> Deactivate</button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create New Offer"
        footer={<><button className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { toast.success('Offer created!'); setShowCreate(false); }}>Create Offer</button></>}
      >
        <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
          <div className="form-group"><label className="form-label">Coupon Code</label><input className="form-input" placeholder="e.g. SUMMER20" /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group"><label className="form-label">Discount Type</label><select className="form-input"><option>percentage</option><option>flat</option></select></div>
            <div className="form-group"><label className="form-label">Discount Value</label><input className="form-input" type="number" placeholder="e.g. 20" /></div>
          </div>
          <div className="form-group"><label className="form-label">Description</label><input className="form-input" placeholder="Brief description" /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group"><label className="form-label">Valid Until</label><input className="form-input" type="date" /></div>
            <div className="form-group"><label className="form-label">Max Usage</label><input className="form-input" type="number" /></div>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
}

// ========== DESTINATIONS ==========
export function AdminDestinations() {
  const toast = useToast();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Destinations' }]} />
      <div className="page-header">
        <h1 className="page-title">Destinations</h1>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}><Plus size={18} /> Add Destination</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-5)' }}>
        {destinations.map(d => (
          <div key={d.id} className="card" style={{ overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 160 }}>
              <img src={d.image} alt={d.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
              <div style={{ position: 'absolute', bottom: 12, left: 12, color: 'white' }}>
                <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)' }}>{d.name}</div>
                <div style={{ fontSize: 'var(--text-xs)', opacity: 0.9 }}>{d.state}</div>
              </div>
            </div>
            <div style={{ padding: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: 8 }}>
                <span>{d.packages} packages</span>
                <span>⭐ {d.rating}</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => toast.info(`Editing ${d.name}`)}><Edit2 size={13} /> Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => toast.warning('Deleted')}><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Destination"
        footer={<><button className="btn btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { toast.success('Destination added!'); setShowAdd(false); }}>Add</button></>}
      >
        <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
          <div className="form-group"><label className="form-label">Destination Name</label><input className="form-input" placeholder="e.g. Shimla" /></div>
          <div className="form-group"><label className="form-label">State</label><input className="form-input" placeholder="e.g. Himachal Pradesh" /></div>
          <div className="form-group"><label className="form-label">Image URL</label><input className="form-input" placeholder="https://..." /></div>
          <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" rows={3} placeholder="Brief description" /></div>
        </div>
      </Modal>
    </AdminLayout>
  );
}

// ========== HOTELS ==========
export function AdminHotels() {
  const toast = useToast();
  const [hotelList, setHotelList] = useState(hotels);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', destination: destinations[0]?.name || '', stars: 4, roomTypes: 'Standard, Deluxe', facilities: 'WiFi, Restaurant, Parking' });

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', destination: destinations[0]?.name || '', stars: 4, roomTypes: 'Standard, Deluxe', facilities: 'WiFi, Restaurant, Parking' });
    setShowModal(true);
  };

  const openEdit = (h) => {
    setEditingId(h.id);
    setForm({
      name: h.name,
      destination: h.destination,
      stars: h.stars,
      roomTypes: h.roomTypes.join(', '),
      facilities: h.facilities.join(', '),
    });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.destination.trim()) {
      toast.error('Please enter hotel name and destination');
      return;
    }
    const payload = {
      id: editingId || Date.now(),
      name: form.name.trim(),
      destination: form.destination.trim(),
      stars: Number(form.stars) || 4,
      roomTypes: form.roomTypes.split(',').map(s => s.trim()).filter(Boolean),
      facilities: form.facilities.split(',').map(s => s.trim()).filter(Boolean),
    };
    if (editingId) {
      setHotelList(prev => prev.map(h => (h.id === editingId ? payload : h)));
      toast.success('Hotel updated!');
    } else {
      setHotelList(prev => [payload, ...prev]);
      toast.success('Hotel added!');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setHotelList(prev => prev.filter(h => h.id !== id));
    toast.warning('Hotel deleted');
  };

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Hotels' }]} />
      <div className="page-header">
        <h1 className="page-title">Hotels</h1>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={18} /> Add Hotel</button>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Hotel Name</th><th>Destination</th><th>Stars</th><th>Room Types</th><th>Facilities</th><th>Actions</th></tr></thead>
            <tbody>
              {hotelList.map(h => (
                <tr key={h.id}>
                  <td style={{ fontWeight: 700 }}>{h.name}</td>
                  <td>{h.destination}</td>
                  <td>{Array.from({ length: h.stars }).map((_, i) => <span key={i} style={{ color: '#F59E0B' }}>★</span>)}</td>
                  <td><div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>{h.roomTypes.map(r => <span key={r} className="badge badge-info">{r}</span>)}</div></td>
                  <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{h.facilities.slice(0, 3).join(', ')}</td>
                  <td><div style={{ display: 'flex', gap: 4 }}><button className="btn-icon btn-sm" onClick={() => openEdit(h)} title="Edit"><Edit2 size={15} /></button><button className="btn-icon btn-sm" onClick={() => handleDelete(h.id)} title="Delete" style={{ color: 'var(--error)' }}><Trash2 size={15} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Hotel' : 'Add New Hotel'}
        footer={<><button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" form="hotel-form" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Hotel'}</button></>}
      >
        <form id="hotel-form" onSubmit={handleSave} style={{ display: 'grid', gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Hotel Name *</label>
            <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. The Snow Palace" required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group">
              <label className="form-label">Destination *</label>
              <select className="form-input" value={form.destination} onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}>
                {destinations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Star Rating</label>
              <select className="form-input" value={form.stars} onChange={e => setForm(f => ({ ...f, stars: Number(e.target.value) }))}>
                {[1, 2, 3, 4, 5].map(s => <option key={s} value={s}>{s} Star{s > 1 ? 's' : ''}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Room Types (comma-separated)</label>
            <input className="form-input" value={form.roomTypes} onChange={e => setForm(f => ({ ...f, roomTypes: e.target.value }))} placeholder="Standard, Deluxe, Suite" />
          </div>
          <div className="form-group">
            <label className="form-label">Facilities (comma-separated)</label>
            <input className="form-input" value={form.facilities} onChange={e => setForm(f => ({ ...f, facilities: e.target.value }))} placeholder="WiFi, Pool, Restaurant, Spa" />
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}

// ========== TRANSPORT ==========
export function AdminTransport() {
  const toast = useToast();
  const [vehicleList, setVehicleList] = useState(vehicles);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ type: 'Private Car', vehicle: '', capacity: 4 });

  const openAdd = () => {
    setEditingId(null);
    setForm({ type: 'Private Car', vehicle: '', capacity: 4 });
    setShowModal(true);
  };

  const openEdit = (v) => {
    setEditingId(v.id);
    setForm({ type: v.type, vehicle: v.vehicle, capacity: v.capacity });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.type.trim() || !form.vehicle.trim()) {
      toast.error('Please enter transport type and vehicle name');
      return;
    }
    const payload = {
      id: editingId || Date.now(),
      type: form.type.trim(),
      vehicle: form.vehicle.trim(),
      capacity: Math.max(1, Number(form.capacity) || 1),
    };
    if (editingId) {
      setVehicleList(prev => prev.map(v => (v.id === editingId ? payload : v)));
      toast.success('Vehicle updated!');
    } else {
      setVehicleList(prev => [payload, ...prev]);
      toast.success('Vehicle added!');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setVehicleList(prev => prev.filter(v => v.id !== id));
    toast.warning('Vehicle deleted');
  };

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Transportation' }]} />
      <div className="page-header">
        <h1 className="page-title">Transportation</h1>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={18} /> Add Vehicle</button>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Transport Type</th><th>Vehicle</th><th>Capacity</th><th>Actions</th></tr></thead>
            <tbody>
              {vehicleList.map(v => (
                <tr key={v.id}>
                  <td style={{ fontWeight: 700 }}>{v.type}</td>
                  <td>{v.vehicle}</td>
                  <td>{v.capacity} persons</td>
                  <td><div style={{ display: 'flex', gap: 4 }}><button className="btn-icon btn-sm" onClick={() => openEdit(v)} title="Edit"><Edit2 size={15} /></button><button className="btn-icon btn-sm" onClick={() => handleDelete(v.id)} title="Delete" style={{ color: 'var(--error)' }}><Trash2 size={15} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Vehicle' : 'Add New Vehicle'}
        footer={<><button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" form="vehicle-form" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Vehicle'}</button></>}
      >
        <form id="vehicle-form" onSubmit={handleSave} style={{ display: 'grid', gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Transport Type *</label>
            <select className="form-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
              {['Private Car', 'Flight + Cab', 'Train + Cab', 'Bus', 'Tempo Traveller', 'Flight'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Vehicle Model / Description *</label>
            <input className="form-input" value={form.vehicle} onChange={e => setForm(f => ({ ...f, vehicle: e.target.value }))} placeholder="e.g. Luxury SUV / Innova Crysta" required />
          </div>
          <div className="form-group">
            <label className="form-label">Seating Capacity *</label>
            <input className="form-input" type="number" min={1} max={100} value={form.capacity} onChange={e => setForm(f => ({ ...f, capacity: e.target.value }))} required />
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}

// ========== MEALS ==========
export function AdminMeals() {
  const initialMeals = [
    { id: 1, name: 'Mountain Breakfast Combo', type: 'Breakfast', items: 'Eggs, Toast, Butter, Jam, Tea/Coffee', packages: 5 },
    { id: 2, name: 'Kerala Sadhya', type: 'Lunch', items: 'Rice, Sambar, Rasam, Avial, Payasam', packages: 3 },
    { id: 3, name: 'Rajasthani Dinner Thali', type: 'Dinner', items: 'Dal Baati Churma, Gatte ki Sabzi, Roti, Rice', packages: 4 },
    { id: 4, name: 'Continental Breakfast', type: 'Breakfast', items: 'Croissant, Fruits, Yoghurt, Juice, Coffee', packages: 6 },
    { id: 5, name: 'Kashmiri Wazwan', type: 'Dinner', items: 'Rogan Josh, Yakhni, Tabak Maaz, Kahwa', packages: 2 },
  ];
  const toast = useToast();
  const [mealList, setMealList] = useState(initialMeals);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', type: 'Breakfast', items: '', packages: 1 });

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', type: 'Breakfast', items: '', packages: 1 });
    setShowModal(true);
  };

  const openEdit = (m) => {
    setEditingId(m.id);
    setForm({ name: m.name, type: m.type, items: m.items, packages: m.packages });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.items.trim()) {
      toast.error('Please enter meal plan name and included items');
      return;
    }
    const payload = {
      id: editingId || Date.now(),
      name: form.name.trim(),
      type: form.type,
      items: form.items.trim(),
      packages: Math.max(0, Number(form.packages) || 0),
    };
    if (editingId) {
      setMealList(prev => prev.map(m => (m.id === editingId ? payload : m)));
      toast.success('Meal plan updated!');
    } else {
      setMealList(prev => [payload, ...prev]);
      toast.success('Meal plan added!');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setMealList(prev => prev.filter(m => m.id !== id));
    toast.warning('Meal plan deleted');
  };

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Meals & Food' }]} />
      <div className="page-header">
        <h1 className="page-title">Meals & Food Management</h1>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={18} /> Add Meal Plan</button>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Meal Name</th><th>Type</th><th>Items</th><th>Used in Packages</th><th>Actions</th></tr></thead>
            <tbody>
              {mealList.map(m => (
                <tr key={m.id}>
                  <td style={{ fontWeight: 700 }}>{m.name}</td>
                  <td><span className={`badge ${m.type === 'Breakfast' ? 'badge-info' : m.type === 'Lunch' ? 'badge-warning' : 'badge-primary'}`}>{m.type}</span></td>
                  <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', maxWidth: 240 }}>{m.items}</td>
                  <td>{m.packages}</td>
                  <td><div style={{ display: 'flex', gap: 4 }}><button className="btn-icon btn-sm" onClick={() => openEdit(m)} title="Edit"><Edit2 size={15} /></button><button className="btn-icon btn-sm" onClick={() => handleDelete(m.id)} title="Delete" style={{ color: 'var(--error)' }}><Trash2 size={15} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Meal Plan' : 'Add Meal Plan'}
        footer={<><button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" form="meal-form" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Meal Plan'}</button></>}
      >
        <form id="meal-form" onSubmit={handleSave} style={{ display: 'grid', gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Meal Plan Name *</label>
            <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Himalayan Breakfast Buffet" required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group">
              <label className="form-label">Meal Type *</label>
              <select className="form-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Packages Count</label>
              <input className="form-input" type="number" min={0} value={form.packages} onChange={e => setForm(f => ({ ...f, packages: e.target.value }))} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Menu Items *</label>
            <textarea className="form-input" rows={3} value={form.items} onChange={e => setForm(f => ({ ...f, items: e.target.value }))} placeholder="e.g. Paratha, Curd, Poha, Tea/Coffee, Fresh Fruits" required />
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}

// ========== SIGHTSEEING ==========
export function AdminSightseeing() {
  const initialSpots = packages.flatMap(p => p.sightseeing.map((s, idx) => ({ id: `${p.id}-${idx}`, ...s, destination: p.destination }))).slice(0, 12);
  const toast = useToast();
  const [spotList, setSpotList] = useState(initialSpots);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', destination: destinations[0]?.name || '', description: '' });

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', destination: destinations[0]?.name || '', description: '' });
    setShowModal(true);
  };

  const openEdit = (s) => {
    setEditingId(s.id);
    setForm({ name: s.name, destination: s.destination, description: s.description });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.destination.trim() || !form.description.trim()) {
      toast.error('Please fill in all sightseeing location fields');
      return;
    }
    const payload = {
      id: editingId || `spot-${Date.now()}`,
      name: form.name.trim(),
      destination: form.destination.trim(),
      description: form.description.trim(),
    };
    if (editingId) {
      setSpotList(prev => prev.map(s => (s.id === editingId ? payload : s)));
      toast.success('Sightseeing location updated!');
    } else {
      setSpotList(prev => [payload, ...prev]);
      toast.success('Sightseeing location added!');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setSpotList(prev => prev.filter(s => s.id !== id));
    toast.warning('Sightseeing location deleted');
  };

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Sightseeing' }]} />
      <div className="page-header">
        <h1 className="page-title">Sightseeing Locations</h1>
        <button className="btn btn-primary" onClick={openAdd}><Plus size={18} /> Add Location</button>
      </div>
      <div className="card">
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Location Name</th><th>Destination</th><th>Description</th><th>Actions</th></tr></thead>
            <tbody>
              {spotList.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 700 }}>{s.name}</td>
                  <td><span className="badge badge-primary">{s.destination}</span></td>
                  <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', maxWidth: 300 }}>{s.description}</td>
                  <td><div style={{ display: 'flex', gap: 4 }}><button className="btn-icon btn-sm" onClick={() => openEdit(s)} title="Edit"><Edit2 size={15} /></button><button className="btn-icon btn-sm" onClick={() => handleDelete(s.id)} title="Delete" style={{ color: 'var(--error)' }}><Trash2 size={15} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingId ? 'Edit Sightseeing Location' : 'Add Sightseeing Location'}
        footer={<><button type="button" className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancel</button><button type="submit" form="sightseeing-form" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Location'}</button></>}
      >
        <form id="sightseeing-form" onSubmit={handleSave} style={{ display: 'grid', gap: 'var(--space-4)' }}>
          <div className="form-group">
            <label className="form-label">Location Name *</label>
            <input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Solang Valley" required />
          </div>
          <div className="form-group">
            <label className="form-label">Destination *</label>
            <select className="form-input" value={form.destination} onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}>
              {destinations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea className="form-input" rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description of the sightseeing spot" required />
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}

// ========== REPORTS ==========
export function AdminReports() {
  const totalRevenue = revenueData.reduce((s, r) => s + r.revenue, 0);
  const totalBookingsCount = revenueData.reduce((s, r) => s + r.bookings, 0);

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Reports & Analytics' }]} />
      <div className="page-header"><h1 className="page-title">Reports & Analytics</h1></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <KpiCard label="Total Revenue" value={`₹${(totalRevenue / 100000).toFixed(1)}L`} icon={<DollarSign size={22} />} color="#16A34A" bg="#DCFCE7" trend="↑ 24% vs last period" trendDir="up" />
        <KpiCard label="Total Bookings" value={totalBookingsCount} icon={<Calendar size={22} />} color="#1769AA" bg="#E3F0FB" trend="↑ 18% vs last period" trendDir="up" />
        <KpiCard label="Avg. Booking Value" value={`₹${Math.round(totalRevenue / totalBookingsCount / 1000)}K`} icon={<TrendingUp size={22} />} color="#7C3AED" bg="#EDE9FE" />
        <KpiCard label="Total Packages" value={packages.length} icon={<Package size={22} />} color="#F59E0B" bg="#FEF3C7" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
        <div className="card">
          <div className="card-header"><h3 className="card-title">Revenue Trend</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--divider)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v / 1000}K`} />
                <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
                <Line type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={2.5} dot={{ fill: 'var(--primary)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><h3 className="card-title">Bookings by Destination</h3></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={popularDestinationsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--divider)" />
                <XAxis dataKey="destination" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="bookings" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Packages Table */}
      <div className="card">
        <div className="card-header"><h3 className="card-title">Top Performing Packages</h3></div>
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Package</th><th>Destination</th><th>Bookings</th><th>Revenue</th><th>Rating</th></tr></thead>
            <tbody>
              {packages.sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 5).map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 700 }}>{p.name}</td>
                  <td>{p.destination}</td>
                  <td>{Math.round(p.reviewCount / 3)}</td>
                  <td style={{ fontWeight: 700 }}>₹{(Math.round(p.reviewCount / 3) * p.adultPrice * 2 / 1000).toFixed(0)}K</td>
                  <td><div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ color: '#F59E0B' }}>★</span>{p.rating}</div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

// ========== SETTINGS ==========
export function AdminSettings() {
  const toast = useToast();
  const [settings, setSettings] = useState({
    siteName: 'TravelHub', email: 'admin@travelhub.com', phone: '+91 98765 00000',
    currency: 'INR', taxRate: '18', cancellationDays: '15', maxTravellers: '50',
    emailNotifications: true, smsNotifications: false, whatsappNotifications: true,
  });

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Settings' }]} />
      <div className="page-header"><h1 className="page-title">Settings</h1></div>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 'var(--space-6)' }}>
        <div className="card card-padded" style={{ height: 'fit-content' }}>
          {['General', 'Booking', 'Notifications', 'Payment', 'Security'].map(tab => (
            <div key={tab} style={{ padding: '10px 12px', borderRadius: 'var(--radius)', cursor: 'pointer', fontSize: 'var(--text-sm)', fontWeight: 500, color: tab === 'General' ? 'var(--primary)' : 'var(--text-secondary)', background: tab === 'General' ? 'var(--primary-light)' : 'transparent', marginBottom: 2 }}>{tab}</div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <div className="card card-padded">
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-xl)', marginBottom: 'var(--space-5)' }}>General Settings</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
              {[['Site Name', 'siteName'], ['Contact Email', 'email'], ['Phone Number', 'phone'], ['Currency', 'currency']].map(([label, key]) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className="form-input" value={settings[key]} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
          </div>

          <div className="card card-padded">
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-xl)', marginBottom: 'var(--space-5)' }}>Booking Settings</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
              {[['Tax Rate (%)', 'taxRate'], ['Cancellation Days', 'cancellationDays'], ['Max Travellers', 'maxTravellers']].map(([label, key]) => (
                <div key={key} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className="form-input" type="number" value={settings[key]} onChange={e => setSettings(s => ({ ...s, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
          </div>

          <div className="card card-padded">
            <h3 style={{ fontWeight: 700, fontSize: 'var(--text-xl)', marginBottom: 'var(--space-5)' }}>Notification Preferences</h3>
            {[['emailNotifications', 'Email Notifications', 'Receive booking alerts via email'], ['smsNotifications', 'SMS Notifications', 'Receive alerts via SMS'], ['whatsappNotifications', 'WhatsApp Notifications', 'Receive updates on WhatsApp']].map(([key, label, desc]) => (
              <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4)', marginBottom: 8, border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{desc}</div>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24, cursor: 'pointer' }}>
                  <input type="checkbox" checked={settings[key]} onChange={e => setSettings(s => ({ ...s, [key]: e.target.checked }))} style={{ display: 'none' }} />
                  <div style={{ background: settings[key] ? 'var(--primary)' : 'var(--border-dark)', borderRadius: 12, width: '100%', height: '100%', transition: 'background 0.2s', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 2, left: settings[key] ? 20 : 2, width: 20, height: 20, background: 'white', borderRadius: '50%', transition: 'left 0.2s', boxShadow: 'var(--shadow-sm)' }} />
                  </div>
                </label>
              </div>
            ))}
          </div>

          <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }} onClick={() => toast.success('Settings saved successfully!')}>Save All Settings</button>
        </div>
      </div>
    </AdminLayout>
  );
}

