// Explore Packages Page
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Clock, Star, ArrowRight, SlidersHorizontal, X } from 'lucide-react';
import { CustomerLayout } from '../../layout/CustomerLayout';
import { SearchBar, RatingStars, EmptyState, Pagination } from '../../components/common/index';
import { packages, destinations } from '../../resources/mockData';
import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist } from '../../providers/store';
import { useToast } from '../../hooks/useToast';

const ITEMS_PER_PAGE = 6;

const categories = ['All', 'Adventure', 'Beach', 'Nature', 'Cultural', 'Spiritual'];
const durations = ['All', '3-4 Days', '5-6 Days', '7+ Days'];
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'duration-asc', label: 'Duration: Short to Long' },
];

export default function PackagesPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDestination, setSelectedDestination] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const dispatch = useDispatch();
  const toast = useToast();
  const wishlist = useSelector(s => s.wishlist.items);

  const filtered = useMemo(() => {
    let result = packages.filter(p => p.status === 'published');

    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.destination.toLowerCase().includes(search.toLowerCase()));
    if (selectedCategory !== 'All') result = result.filter(p => p.category === selectedCategory);
    if (selectedDestination !== 'All') result = result.filter(p => p.destination === selectedDestination);
    if (selectedDuration !== 'All') {
      result = result.filter(p => {
        if (selectedDuration === '3-4 Days') return p.days <= 4;
        if (selectedDuration === '5-6 Days') return p.days >= 5 && p.days <= 6;
        if (selectedDuration === '7+ Days') return p.days >= 7;
        return true;
      });
    }
    result = result.filter(p => p.adultPrice >= priceRange[0] && p.adultPrice <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc': return [...result].sort((a, b) => a.adultPrice - b.adultPrice);
      case 'price-desc': return [...result].sort((a, b) => b.adultPrice - a.adultPrice);
      case 'rating': return [...result].sort((a, b) => b.rating - a.rating);
      case 'duration-asc': return [...result].sort((a, b) => a.days - b.days);
      default: return result;
    }
  }, [search, selectedCategory, selectedDestination, selectedDuration, priceRange, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleWishlist = (e, pkg) => {
    e.preventDefault();
    const isIn = wishlist.some(w => w.id === pkg.id);
    dispatch(toggleWishlist(pkg));
    toast[isIn ? 'info' : 'success'](isIn ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  const resetFilters = () => {
    setSearch(''); setSelectedCategory('All'); setSelectedDestination('All');
    setSelectedDuration('All'); setPriceRange([0, 50000]); setSortBy('featured');
    setCurrentPage(1);
  };

  return (
    <CustomerLayout>
      {/* Page Banner */}
      <div style={{ background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)', padding: 'var(--space-12) 0', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: 'var(--text-5xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 8 }}>Explore Tour Packages</h1>
          <p style={{ fontSize: 'var(--text-lg)', opacity: 0.85 }}>Discover {packages.filter(p => p.status === 'published').length} incredible packages across India</p>
        </div>
      </div>

      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        {/* Filter Bar */}
        <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', padding: 'var(--space-5)', marginBottom: 'var(--space-6)', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
            <SearchBar placeholder="Search packages or destinations..." value={search} onChange={v => { setSearch(v); setCurrentPage(1); }} className="" style={{ flex: '1 1 240px' }} />
            <select className="form-input" style={{ flex: '0 1 160px' }} value={selectedDestination} onChange={e => { setSelectedDestination(e.target.value); setCurrentPage(1); }}>
              <option value="All">All Destinations</option>
              {destinations.map(d => <option key={d.id}>{d.name}</option>)}
            </select>
            <select className="form-input" style={{ flex: '0 1 160px' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
              {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button className="btn btn-outline btn-sm" onClick={() => setFiltersOpen(!filtersOpen)}>
              <SlidersHorizontal size={15} /> Filters
            </button>
            <button className="btn btn-ghost btn-sm" onClick={resetFilters}><X size={15} /> Reset</button>
          </div>

          {filtersOpen && (
            <div style={{ marginTop: 'var(--space-5)', paddingTop: 'var(--space-5)', borderTop: '1px solid var(--divider)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Category</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {categories.map(c => (
                      <button key={c} onClick={() => { setSelectedCategory(c); setCurrentPage(1); }} className={`btn btn-sm ${selectedCategory === c ? 'btn-primary' : 'btn-outline'}`}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Duration</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {durations.map(d => (
                      <button key={d} onClick={() => { setSelectedDuration(d); setCurrentPage(1); }} className={`btn btn-sm ${selectedDuration === d ? 'btn-primary' : 'btn-outline'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Max Price: ₹{priceRange[1].toLocaleString('en-IN')}</div>
                  <input type="range" min={5000} max={50000} step={1000} value={priceRange[1]} onChange={e => { setPriceRange([0, +e.target.value]); setCurrentPage(1); }} style={{ width: 200, accentColor: 'var(--primary)' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> packages</span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <EmptyState title="No packages found" description="Try adjusting your search or filters." />
        ) : (
          <>
            <div className="grid-3" style={{ marginBottom: 'var(--space-8)' }}>
              {paginated.map(pkg => {
                const isWishlisted = wishlist.some(w => w.id === pkg.id);
                return (
                  <Link key={pkg.id} to={`/packages/${pkg.id}`} style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ transition: 'transform var(--transition), box-shadow var(--transition)', height: '100%' }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-xl)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                    >
                      <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                        <img src={pkg.image} alt={pkg.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', top: 10, left: 10, display: 'flex', gap: 6 }}>
                          {pkg.bestSeller && <span style={{ background: 'var(--accent)', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>Best Seller</span>}
                        </div>
                        <button onClick={e => handleWishlist(e, pkg)} style={{ position: 'absolute', top: 10, right: 10, width: 34, height: 34, background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', border: 'none', cursor: 'pointer' }}>
                          <Heart size={15} fill={isWishlisted ? 'var(--error)' : 'none'} color={isWishlisted ? 'var(--error)' : 'var(--text-secondary)'} />
                        </button>
                        <div style={{ position: 'absolute', bottom: 10, left: 10, background: 'rgba(0,0,0,0.6)', color: 'white', padding: '3px 10px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={11} />{pkg.duration}
                        </div>
                      </div>
                      <div style={{ padding: 'var(--space-4)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 6 }}>
                          <MapPin size={13} />{pkg.destination}, {pkg.state}
                        </div>
                        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 8 }}>{pkg.name}</h3>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 10, lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{pkg.shortDescription}</p>
                        <RatingStars rating={pkg.rating} />
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--divider)' }}>
                          <div>
                            <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--primary)' }}>₹{pkg.adultPrice.toLocaleString('en-IN')}</div>
                            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>per person</span>
                          </div>
                          <span className="btn btn-primary btn-sm">View <ArrowRight size={13} /></span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            </div>
          </>
        )}
      </div>
    </CustomerLayout>
  );
}

