// Common reusable components
import { X, CheckCircle, AlertCircle, Info, AlertTriangle, ChevronLeft, ChevronRight, Search, Star } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { removeToast } from '../../providers/store';

// ============ BUTTON ============
export function Button({ children, variant = 'primary', size = '', className = '', ...props }) {
  return (
    <button className={`btn btn-${variant} ${size ? `btn-${size}` : ''} ${className}`} {...props}>
      {children}
    </button>
  );
}

// ============ INPUT ============
export function Input({ label, error, hint, className = '', ...props }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <input className={`form-input ${error ? 'error' : ''} ${className}`} {...props} />
      {error && <span className="form-error">{error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ============ SELECT ============
export function Select({ label, error, options = [], className = '', ...props }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <select className={`form-input ${error ? 'error' : ''} ${className}`} {...props}>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

// ============ TEXTAREA ============
export function Textarea({ label, error, hint, className = '', ...props }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <textarea className={`form-input ${error ? 'error' : ''} ${className}`} {...props} />
      {error && <span className="form-error">{error}</span>}
      {hint && !error && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// ============ MODAL ============
export function Modal({ isOpen, onClose, title, children, footer, size = 'md' }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        style={{ maxWidth: size === 'lg' ? 720 : size === 'xl' ? 900 : 560 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button className="btn-icon" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ============ DRAWER ============
export function Drawer({ isOpen, onClose, title, children, footer }) {
  if (!isOpen) return null;
  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-header">
          <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{title}</h3>
          <button className="btn-icon" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="drawer-body">{children}</div>
        {footer && <div className="drawer-footer">{footer}</div>}
      </div>
    </>
  );
}

// ============ STATUS BADGE ============
export function StatusBadge({ status }) {
  const map = {
    published: 'success', active: 'success', confirmed: 'success', approved: 'success', paid: 'success',
    pending: 'warning', draft: 'secondary', processing: 'info',
    cancelled: 'error', rejected: 'error', unpublished: 'secondary', inactive: 'secondary',
    completed: 'primary', refunded: 'info',
  };
  const variant = map[status?.toLowerCase()] || 'secondary';
  return <span className={`badge badge-${variant}`}>{status}</span>;
}

// ============ LOADING SPINNER ============
export function LoadingSpinner({ size = 24, center = false }) {
  const spinner = <div className="spinner" style={{ width: size, height: size }} />;
  if (center) return <div className="loading-center">{spinner}</div>;
  return spinner;
}

// ============ EMPTY STATE ============
export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <p className="empty-state-title">{title}</p>
      {description && <p className="empty-state-desc">{description}</p>}
      {action}
    </div>
  );
}

// ============ CONFIRMATION DIALOG ============
export function ConfirmDialog({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm', variant = 'danger' }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant={variant} onClick={onConfirm}>{confirmText}</Button>
        </>
      }
    >
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{message}</p>
    </Modal>
  );
}

// ============ PAGINATION ============
export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button className="page-btn" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <ChevronLeft size={16} />
      </button>
      {pages.map(p => (
        <button key={p} className={`page-btn ${p === currentPage ? 'active' : ''}`} onClick={() => onPageChange(p)}>
          {p}
        </button>
      ))}
      <button className="page-btn" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

// ============ SEARCH BAR ============
export function SearchBar({ placeholder = 'Search...', value, onChange, className = '' }) {
  return (
    <div className={`search-input-wrapper ${className}`}>
      <Search size={16} className="search-icon" />
      <input
        className="form-input"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

// ============ KPI CARD ============
export function KpiCard({ icon, label, value, trend, trendDir, color = '#1769AA', bg = '#E3F0FB' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-icon" style={{ background: bg, color }}>
        {icon}
      </div>
      <div className="kpi-content">
        <div className="kpi-label">{label}</div>
        <div className="kpi-value">{value}</div>
        {trend && <div className={`kpi-trend ${trendDir}`}>{trend}</div>}
      </div>
    </div>
  );
}

// ============ RATING STARS ============
export function RatingStars({ rating, size = 14, showValue = true }) {
  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={size} fill={i <= Math.round(rating) ? '#F59E0B' : 'none'} className={i <= Math.round(rating) ? 'star' : 'star-empty'} />
      ))}
      {showValue && <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>{rating}</span>}
    </div>
  );
}

// ============ AVATAR ============
export function Avatar({ name = '', size = 'md' }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['#1769AA', '#38A8E8', '#16A34A', '#F59E0B', '#8B5CF6', '#EC4899'];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className={`avatar avatar-${size}`} style={{ background: color }}>
      {initials}
    </div>
  );
}

// ============ BREADCRUMB ============
export function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb">
      {items.map((item, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {i > 0 && <span className="breadcrumb-sep">/</span>}
          {item.href ? (
            <a href={item.href} style={{ color: 'var(--text-secondary)' }} className="breadcrumb-link">{item.label}</a>
          ) : (
            <span className="breadcrumb-current">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// ============ TOAST CONTAINER ============
export function ToastContainer() {
  const toasts = useSelector(s => s.toast.toasts);
  const dispatch = useDispatch();
  const icons = { success: <CheckCircle size={18} color="var(--success)" />, error: <AlertCircle size={18} color="var(--error)" />, warning: <AlertTriangle size={18} color="var(--warning)" />, info: <Info size={18} color="var(--info)" /> };
  if (!toasts.length) return null;
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          {icons[t.type]}
          <span className="toast-message">{t.message}</span>
          <button className="btn-icon btn-sm" onClick={() => dispatch(removeToast(t.id))}><X size={14} /></button>
        </div>
      ))}
    </div>
  );
}

// ============ STEP INDICATOR ============
export function StepIndicator({ steps, currentStep }) {
  return (
    <div className="step-indicator">
      {steps.map((step, i) => {
        const num = i + 1;
        const isActive = num === currentStep;
        const isDone = num < currentStep;
        return (
          <div key={i} className="step-item">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div className={`step-circle ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>
                {isDone ? '✓' : num}
              </div>
              <span className={`step-label ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>{step}</span>
            </div>
            {i < steps.length - 1 && <div className={`step-line ${isDone ? 'done' : ''}`} />}
          </div>
        );
      })}
    </div>
  );
}

// ============ DATA TABLE ============
export function DataTable({ columns, data, emptyMessage = 'No data found' }) {
  if (!data?.length) {
    return <div className="empty-state" style={{ padding: 48 }}><p className="empty-state-title">{emptyMessage}</p></div>;
  }
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>{columns.map(col => <th key={col.key}>{col.label}</th>)}</tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map(col => (
                <td key={col.key}>{col.render ? col.render(row[col.key], row) : row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ============ SECTION HEADER ============
export function SectionHeader({ label, title, description }) {
  return (
    <div className="section-header">
      {label && <span className="section-label">{label}</span>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}

