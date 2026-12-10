// Admin Dashboard Page
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Users, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { AdminLayout } from '../../layout/AdminLayout';
import { KpiCard, StatusBadge } from '../../components/common/index';
import { bookings, customers, packages, revenueData, bookingStatusData, popularDestinationsData } from '../../resources/mockData';

export default function AdminDashboard() {
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.paymentStatus === 'paid' ? b.totalAmount : 0), 0);
  const pendingBookings = bookings.filter(b => b.bookingStatus === 'pending').length;

  return (
    <AdminLayout>
      <div>
        <div style={{ marginBottom: 'var(--space-6)' }}>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 4 }}>Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Welcome back! Here's what's happening with TravelHub today.</p>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          <KpiCard icon={<Package size={22} />} label="Total Packages" value={packages.length} trend="↑ 2 this month" trendDir="up" color="#1769AA" bg="#E3F0FB" />
          <KpiCard icon={<Package size={22} />} label="Active Packages" value={packages.filter(p => p.status === 'published').length} trend="All published" color="#16A34A" bg="#DCFCE7" />
          <KpiCard icon={<Users size={22} />} label="Total Customers" value={customers.length} trend="↑ 12% this month" trendDir="up" color="#7C3AED" bg="#EDE9FE" />
          <KpiCard icon={<Calendar size={22} />} label="Total Bookings" value={bookings.length} trend="↑ 8 this week" trendDir="up" color="#F59E0B" bg="#FEF3C7" />
          <KpiCard icon={<Clock size={22} />} label="Pending Bookings" value={pendingBookings} trend="Needs review" color="#DC2626" bg="#FEE2E2" />
          <KpiCard icon={<DollarSign size={22} />} label="Total Revenue" value={`₹${(totalRevenue / 100000).toFixed(1)}L`} trend="↑ 24% this month" trendDir="up" color="#059669" bg="#D1FAE5" />
        </div>

        {/* Charts Row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
          <div className="card">
            <div className="card-header"><h3 className="card-title">Monthly Revenue</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--divider)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v / 1000}K`} />
                  <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Revenue']} />
                  <Bar dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3 className="card-title">Booking Status</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={bookingStatusData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                    {bookingStatusData.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                {bookingStatusData.map(d => (
                  <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 'var(--text-xs)' }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color }} />{d.name}: {d.value}%
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
          <div className="card">
            <div className="card-header"><h3 className="card-title">Monthly Bookings</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--divider)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="bookings" stroke="var(--secondary)" strokeWidth={2} dot={{ fill: 'var(--secondary)' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><h3 className="card-title">Popular Destinations</h3></div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={popularDestinationsData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--divider)" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="destination" type="category" tick={{ fontSize: 12 }} width={70} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="var(--accent)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Data */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          {/* Recent Bookings */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Recent Bookings</h3>
              <Link to="/admin/bookings" style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)', fontWeight: 600 }}>View All</Link>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead><tr><th>ID</th><th>Package</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {bookings.slice(0, 5).map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 'var(--text-xs)' }}>{b.id}</td>
                      <td style={{ fontSize: 'var(--text-xs)' }}>{b.packageName}</td>
                      <td style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>₹{b.totalAmount.toLocaleString('en-IN')}</td>
                      <td><StatusBadge status={b.bookingStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Customers */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Recent Customers</h3>
              <Link to="/admin/customers" style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)', fontWeight: 600 }}>View All</Link>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead><tr><th>Customer</th><th>Bookings</th><th>Spent</th><th>Status</th></tr></thead>
                <tbody>
                  {customers.slice(0, 5).map(c => (
                    <tr key={c.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ width: 28, height: 28, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{c.name[0]}</div>
                          <div style={{ fontSize: 'var(--text-xs)' }}>{c.name}</div>
                        </div>
                      </td>
                      <td style={{ fontSize: 'var(--text-sm)' }}>{c.totalBookings}</td>
                      <td style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>₹{(c.totalSpending / 1000).toFixed(0)}K</td>
                      <td><StatusBadge status={c.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

