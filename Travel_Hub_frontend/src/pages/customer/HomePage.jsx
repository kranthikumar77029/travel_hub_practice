// Customer Portal - Homepage
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Search, MapPin, Calendar, Users, ArrowRight, Star, Heart, Clock, Shield, Award, RefreshCw } from 'lucide-react';
import { CustomerLayout } from '../../layout/CustomerLayout';
import { SectionHeader, RatingStars } from '../../components/common/index';
import { packages, destinations, testimonials, whyChooseUs } from '../../resources/mockData';
import { toggleWishlist } from '../../providers/store';
import { useToast } from '../../hooks/useToast';

function HeroSection() {
  const [searchData, setSearchData] = useState({ destination: '', date: '', travellers: 1 });
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/packages?destination=${searchData.destination}&date=${searchData.date}&travellers=${searchData.travellers}`);
  };

  return (
    <section style={{ position: 'relative', minHeight: '90vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85)',
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(10,20,60,0.75) 0%, rgba(23,105,170,0.5) 100%)' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 680, animation: 'fadeIn 0.8s ease' }}>
          <span style={{ display: 'inline-block', background: 'rgba(255,159,67,0.9)', color: 'white', padding: '6px 16px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-5)', letterSpacing: '0.05em' }}>
            🌏 Discover India's Best Destinations
          </span>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 68px)', fontWeight: 800, color: 'white', lineHeight: 1.1, marginBottom: 'var(--space-5)', fontFamily: 'var(--font-heading)' }}>
            Discover Your<br /><span style={{ color: 'var(--accent)' }}>Next Adventure</span>
          </h1>
          <p style={{ fontSize: 'var(--text-xl)', color: 'rgba(255,255,255,0.85)', maxWidth: 520, lineHeight: 1.7, marginBottom: 'var(--space-8)' }}>
            From the snow-capped peaks of Manali to the sun-kissed beaches of Goa — craft unforgettable memories with TravelHub's expert-curated packages.
          </p>

          {/* Search Panel */}
          <form onSubmit={handleSearch} style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-xl)', display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 180px' }}>
              <label style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                <MapPin size={12} />Destination
              </label>
              <select className="form-input" value={searchData.destination} onChange={e => setSearchData(d => ({ ...d, destination: e.target.value }))}>
                <option value="">All Destinations</option>
                {destinations.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
              </select>
            </div>
            <div style={{ flex: '1 1 160px' }}>
              <label style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                <Calendar size={12} />Travel Date
              </label>
              <input type="date" className="form-input" value={searchData.date} onChange={e => setSearchData(d => ({ ...d, date: e.target.value }))} />
            </div>
            <div style={{ flex: '0 1 140px' }}>
              <label style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                <Users size={12} />Travellers
              </label>
              <input type="number" className="form-input" min={1} max={30} value={searchData.travellers} onChange={e => setSearchData(d => ({ ...d, travellers: e.target.value }))} />
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ flexShrink: 0 }}>
              <Search size={18} /> Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function PackageCard({ pkg }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const wishlist = useSelector(s => s.wishlist.items);
  const isWishlisted = wishlist.some(w => w.id === pkg.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(pkg));
    toast[isWishlisted ? 'info' : 'success'](isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  return (
    <Link to={`/packages/${pkg.id}`} style={{ display: 'block', textDecoration: 'none' }}>
      <div className="card" style={{ transition: 'transform var(--transition), box-shadow var(--transition)', cursor: 'pointer' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-xl)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
      >
        <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
          <img src={pkg.image} alt={pkg.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
          <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6 }}>
            {pkg.bestSeller && <span style={{ background: 'var(--accent)', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>Best Seller</span>}
            {pkg.featured && <span style={{ background: 'var(--primary)', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-full)' }}>Featured</span>}
          </div>
          <button onClick={handleWishlist} style={{ position: 'absolute', top: 10, right: 10, width: 36, height: 36, background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', border: 'none', cursor: 'pointer', transition: 'transform var(--transition)' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Heart size={16} fill={isWishlisted ? 'var(--error)' : 'none'} color={isWishlisted ? 'var(--error)' : 'var(--text-secondary)'} />
          </button>
          <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'rgba(0,0,0,0.6)', color: 'white', padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Clock size={12} />{pkg.duration}
          </div>
        </div>
        <div style={{ padding: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6, color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
            <MapPin size={13} />
            <span>{pkg.destination}, {pkg.state}</span>
          </div>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>{pkg.name}</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <RatingStars rating={pkg.rating} />
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>({pkg.reviewCount} reviews)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--divider)' }}>
            <div>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>Starting from</span>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--primary)' }}>₹{pkg.adultPrice.toLocaleString('en-IN')}</div>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>per person</span>
            </div>
            <span className="btn btn-primary btn-sm">View Details <ArrowRight size={14} /></span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function DestinationCard({ dest }) {
  return (
    <Link to={`/packages?destination=${dest.name}`} style={{ display: 'block', textDecoration: 'none' }}>
      <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: 240, cursor: 'pointer', transition: 'transform var(--transition)' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'var(--space-4)' }}>
          <h3 style={{ color: 'white', fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 2 }}>{dest.name}</h3>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--text-sm)' }}>{dest.state} • {dest.packages} Packages</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
            <Star size={12} fill="#F59E0B" color="#F59E0B" />
            <span style={{ color: 'white', fontSize: 'var(--text-xs)', fontWeight: 600 }}>{dest.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const featuredPackages = packages.filter(p => p.featured).slice(0, 6);
  const bestSellers = packages.filter(p => p.bestSeller).slice(0, 3);
  const featuredDests = destinations.filter(d => d.featured);

  const iconMap = { Shield: <Shield size={28} />, Award: <Award size={28} />, Users: <Users size={28} />, Clock: <Clock size={28} />, Star: <Star size={28} />, RefreshCw: <RefreshCw size={28} /> };

  return (
    <CustomerLayout>
      <HeroSection />

      {/* Popular Destinations */}
      <section style={{ padding: 'var(--space-16) 0', background: 'var(--surface)' }}>
        <div className="container">
          <SectionHeader label="Explore India" title="Popular Destinations" description="Discover the most loved travel destinations across incredible India." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-5)' }}>
            {featuredDests.map(d => <DestinationCard key={d.id} dest={d} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-8)' }}>
            <Link to="/packages" className="btn btn-outline">View All Destinations <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section style={{ padding: 'var(--space-16) 0', background: 'var(--bg)' }}>
        <div className="container">
          <SectionHeader label="Handpicked For You" title="Featured Tour Packages" description="Carefully crafted itineraries for the most extraordinary travel experiences." />
          <div className="grid-3">
            {featuredPackages.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-8)' }}>
            <Link to="/packages" className="btn btn-primary btn-lg">Explore All Packages <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section style={{ padding: 'var(--space-16) 0', background: 'var(--surface)' }}>
        <div className="container">
          <SectionHeader label="Most Popular" title="Best-Selling Packages" description="These packages are loved by thousands of happy travelers." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
            {bestSellers.map(pkg => <PackageCard key={pkg.id} pkg={pkg} />)}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: 'var(--space-16) 0', background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
        <div className="container">
          <SectionHeader label="Why TravelHub" title="Your Perfect Travel Partner" description="We go above and beyond to make your travel experience extraordinary." />
          <div className="grid-3">
            {whyChooseUs.map((item, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-md)', padding: 'var(--space-6)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', transition: 'transform var(--transition)' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ width: 60, height: 60, background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)', color: 'white' }}>
                  {iconMap[item.icon]}
                </div>
                <h3 style={{ color: 'white', fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--text-sm)', lineHeight: 1.7 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section style={{ padding: 'var(--space-16) 0', background: 'var(--bg)' }}>
        <div className="container">
          <SectionHeader label="Limited Time" title="Special Offers" description="Grab these exclusive deals before they're gone!" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
            {[
              { title: 'Early Bird Discount', desc: 'Book 30 days in advance and save 20% on any package', code: 'EARLYBIRD20', color: '#1769AA', bg: 'linear-gradient(135deg, #E3F0FB, #BDD8F5)' },
              { title: 'New User Offer', desc: 'First-time users get ₹500 off on bookings above ₹5,000', code: 'NEWUSER500', color: '#16A34A', bg: 'linear-gradient(135deg, #DCFCE7, #A7F3D0)' },
              { title: 'Winter Special', desc: 'Get 15% off on winter packages to Manali, Kashmir & Ooty', code: 'WINTER15', color: '#7C3AED', bg: 'linear-gradient(135deg, #EDE9FE, #C4B5FD)' },
            ].map((offer, i) => (
              <div key={i} style={{ background: offer.bg, borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', border: '1px solid rgba(0,0,0,0.05)' }}>
                <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: offer.color, marginBottom: 8 }}>{offer.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>{offer.desc}</p>
                <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: 'var(--radius)', padding: '8px 14px', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 600 }}>USE CODE:</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 800, color: offer.color, letterSpacing: '0.08em' }}>{offer.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: 'var(--space-16) 0', background: 'var(--surface)' }}>
        <div className="container">
          <SectionHeader label="Happy Travelers" title="What Our Customers Say" description="Real experiences from real travelers who explored India with TravelHub." />
          <div className="grid-3" style={{ gap: 'var(--space-5)' }}>
            {testimonials.slice(0, 3).map(t => (
              <div key={t.id} className="card card-padded" style={{ transition: 'transform var(--transition)' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <RatingStars rating={t.rating} />
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 'var(--space-4) 0', fontStyle: 'italic' }}>"{t.comment}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 40, height: 40, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 'var(--text-base)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{t.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{t.location} • {t.tour}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: 'var(--space-12) 0', background: 'var(--admin-sidebar-bg)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', fontSize: 'var(--text-3xl)', fontWeight: 700, marginBottom: 'var(--space-3)' }}>Get Travel Inspiration</h2>
          <p style={{ color: '#94A3B8', marginBottom: 'var(--space-6)', fontSize: 'var(--text-base)' }}>Subscribe to receive exclusive deals, travel tips and destination guides.</p>
          <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', gap: 'var(--space-3)', maxWidth: 480, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
            <input type="email" className="form-input" placeholder="Enter your email" style={{ flex: 1, minWidth: 220, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white' }} />
            <button type="submit" className="btn btn-accent">Subscribe</button>
          </form>
        </div>
      </section>
    </CustomerLayout>
  );
}

