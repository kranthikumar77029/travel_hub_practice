// Admin - Package Management
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Eye, Edit2, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { AdminLayout } from '../../layout/AdminLayout';
import { SearchBar, StatusBadge, Pagination, ConfirmDialog, Breadcrumb } from '../../components/common/index';
import { packages as initialPackages } from '../../resources/mockData';
import { useToast } from '../../hooks/useToast';

export default function AdminPackages() {
  const [pkgs, setPkgs] = useState(initialPackages);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [destFilter, setDestFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const toast = useToast();
  const navigate = useNavigate();
  const ITEMS = 8;

  const filtered = pkgs.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.destination.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchDest = destFilter === 'all' || p.destination === destFilter;
    return matchSearch && matchStatus && matchDest;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS);
  const paginated = filtered.slice((currentPage - 1) * ITEMS, currentPage * ITEMS);
  const destinations = [...new Set(pkgs.map(p => p.destination))];

  const toggleStatus = (id) => {
    setPkgs(prev => prev.map(p => p.id === id ? { ...p, status: p.status === 'published' ? 'unpublished' : 'published' } : p));
    toast.success('Package status updated!');
  };

  const handleDelete = () => {
    setPkgs(prev => prev.filter(p => p.id !== deleteId));
    setDeleteId(null);
    toast.success('Package deleted successfully');
  };

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Packages' }]} />

      <div className="page-header">
        <div>
          <h1 className="page-title">Package Management</h1>
          <p className="page-subtitle">{pkgs.length} packages total</p>
        </div>
        <Link to="/admin/packages/create" className="btn btn-primary"><Plus size={18} /> Add New Package</Link>
      </div>

      {/* Filters */}
      <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="filter-bar">
          <SearchBar placeholder="Search packages..." value={search} onChange={v => { setSearch(v); setCurrentPage(1); }} />
          <select className="form-input" style={{ flex: '0 1 160px' }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}>
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="unpublished">Unpublished</option>
            <option value="draft">Draft</option>
          </select>
          <select className="form-input" style={{ flex: '0 1 160px' }} value={destFilter} onChange={e => { setDestFilter(e.target.value); setCurrentPage(1); }}>
            <option value="all">All Destinations</option>
            {destinations.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Destination</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(pkg => (
                <tr key={pkg.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={pkg.image} alt="" style={{ width: 48, height: 36, objectFit: 'cover', borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{pkg.name}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{pkg.category}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{pkg.destination}</td>
                  <td style={{ fontSize: 'var(--text-sm)', whiteSpace: 'nowrap' }}>{pkg.duration}</td>
                  <td style={{ fontWeight: 700 }}>₹{pkg.adultPrice.toLocaleString('en-IN')}</td>
                  <td style={{ fontSize: 'var(--text-sm)' }}>{pkg.maxTravellers}</td>
                  <td><StatusBadge status={pkg.status} /></td>
                  <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{pkg.createdAt}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <Link to={`/packages/${pkg.id}`} className="btn-icon btn-sm" title="View"><Eye size={15} /></Link>
                      <Link to={`/admin/packages/edit/${pkg.id}`} className="btn-icon btn-sm" title="Edit"><Edit2 size={15} /></Link>
                      <button className="btn-icon btn-sm" onClick={() => toggleStatus(pkg.id)} title={pkg.status === 'published' ? 'Unpublish' : 'Publish'}>
                        {pkg.status === 'published' ? <ToggleRight size={15} color="var(--success)" /> : <ToggleLeft size={15} />}
                      </button>
                      <button className="btn-icon btn-sm" onClick={() => setDeleteId(pkg.id)} title="Delete" style={{ color: 'var(--error)' }}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-secondary)' }}>No packages found</div>}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Showing {paginated.length} of {filtered.length} packages</span>
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </div>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Package" message="Are you sure you want to delete this package? This action cannot be undone." confirmText="Delete" variant="danger" />
    </AdminLayout>
  );
}

