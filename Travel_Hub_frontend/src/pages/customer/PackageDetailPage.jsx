// Package Details Page
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MapPin, Clock, Star, Heart, Share2, CheckCircle, XCircle, ChevronDown, ChevronUp, ChevronLeft, Calendar, Users, Plus, Minus } from 'lucide-react';
import { CustomerLayout } from '../../layout/CustomerLayout';
import { RatingStars, StatusBadge, EmptyState } from '../../components/common/index';
import { packages, reviews } from '../../resources/mockData';
import { toggleWishlist, setCurrentBooking } from '../../providers/store';
import { useToast } from '../../hooks/useToast';

export default function PackageDetailPage() {
  const { id } = useParams();
  const pkg = packages.find(p => p.id === +id);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const wishlist = useSelector(s => s.wishlist.items);
  const isWishlisted = wishlist.some(w => w.id === pkg?.id);
  const pkgReviews = reviews.filter(r => r.packageId === pkg?.id && r.status === 'approved');

  const [activeImg, setActiveImg] = useState(0);
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [expandedDay, setExpandedDay] = useState(null);

  if (!pkg) return <CustomerLayout><EmptyState title="Package not found" description="The package you're looking for doesn't exist." action={<Link to="/packages" className="btn btn-primary">Browse Packages</Link>} /></CustomerLayout>;

  const totalPrice = (adults * pkg.adultPrice) + (children * pkg.childPrice);

  const handleBook = () => {
    if (!travelDate) { toast.error('Please select a travel date'); return; }
    dispatch(setCurrentBooking({ package: pkg, travelDate, adults, children, totalPrice }));
    navigate(`/booking/${pkg.id}`);
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(pkg));
    toast[isWishlisted ? 'info' : 'success'](isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  return (
    <CustomerLayout>
      <div className="container" style={{ padding: 'var(--space-6) var(--space-6)' }}>
        {/* Breadcrumb */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 'var(--space-5)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
          <Link to="/">Home</Link> / <Link to="/packages">Packages</Link> / <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{pkg.name}</span>
        </nav>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--space-8)', alignItems: 'start' }}>
          {/* Left Content */}
          <div>
            {/* Image Gallery */}
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 'var(--space-6)' }}>
              <img src={pkg.images[activeImg]} alt={pkg.name} style={{ width: '100%', height: 420, objectFit: 'cover' }} />
              <div style={{ display: 'flex', gap: 8, padding: 'var(--space-3)', background: 'var(--surface)', overflowX: 'auto' }}>
                {pkg.images.map((img, i) => (
                  <img key={i} src={img} onClick={() => setActiveImg(i)} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 'var(--radius)', cursor: 'pointer', border: i === activeImg ? '2px solid var(--primary)' : '2px solid transparent', flexShrink: 0 }} />
                ))}
              </div>
            </div>

            {/* Header */}
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span className="badge badge-primary">{pkg.category}</span>
                <StatusBadge status={pkg.status} />
              </div>
              <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-3)' }}>{pkg.name}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)', flexWrap: 'wrap', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={16} />{pkg.destination}, {pkg.state}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={16} />{pkg.duration}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <RatingStars rating={pkg.rating} />
                  <span>({pkg.reviewCount} reviews)</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                <button className="btn btn-outline btn-sm" onClick={handleWishlist}>
                  <Heart size={16} fill={isWishlisted ? 'var(--error)' : 'none'} color={isWishlisted ? 'var(--error)' : undefined} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                <button className="btn btn-ghost btn-sm"><Share2 size={16} /> Share</button>
              </div>
            </div>

            {/* Description */}
            <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>About This Package</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>{pkg.description}</p>
            </div>

            {/* Itinerary */}
            <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
              <div className="card-header"><h2 className="card-title">Day-wise Itinerary</h2></div>
              <div style={{ padding: 'var(--space-5)' }}>
                {pkg.itinerary.map((day, i) => (
                  <div key={i} style={{ marginBottom: 'var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                    <button onClick={() => setExpandedDay(expandedDay === i ? null : i)} style={{ width: '100%', padding: 'var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: expandedDay === i ? 'var(--primary-light)' : 'var(--bg)', border: 'none', cursor: 'pointer' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                        <div style={{ width: 36, height: 36, background: 'var(--primary)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--text-xs)', fontWeight: 800, flexShrink: 0 }}>D{day.day}</div>
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{day.title}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{day.places?.join(' • ')}</div>
                        </div>
                      </div>
                      {expandedDay === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {expandedDay === i && (
                      <div style={{ padding: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 'var(--space-3)' }}>{day.description}</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)' }}>
                          <div>
                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>Activities</div>
                            {day.activities?.map((a, j) => <div key={j} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', display: 'flex', gap: 6, marginBottom: 4 }}><CheckCircle size={13} color="var(--success)" />{a}</div>)}
                          </div>
                          <div>
                            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>Meals</div>
                            {day.meals?.map((m, j) => <div key={j} style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', display: 'flex', gap: 6, marginBottom: 4 }}><CheckCircle size={13} color="var(--success)" />{m}</div>)}
                          </div>
                          {day.accommodation && (
                            <div>
                              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 6 }}>Stay</div>
                              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{day.accommodation}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel */}
            <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>Hotel Details</h2>
              <div style={{ display: 'flex', gap: 'var(--space-5)', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', marginBottom: 4 }}>{pkg.hotel.name}</div>
                  <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
                    {Array.from({ length: pkg.hotel.stars }).map((_, i) => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
                  </div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 6 }}><MapPin size={13} style={{ display: 'inline' }} /> {pkg.hotel.location}</div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 6 }}>Room: {pkg.hotel.roomType} • {pkg.hotel.nights} Nights</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {pkg.hotel.facilities?.map(f => <span key={f} className="badge badge-primary">{f}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Transport & Meals */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
              <div className="card card-padded">
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>Transportation</h3>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{pkg.transport.type}</div>
                  <div>{pkg.transport.vehicle}</div>
                  <div>Pickup: {pkg.transport.pickup}</div>
                  <div>Drop: {pkg.transport.drop}</div>
                </div>
              </div>
              <div className="card card-padded">
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>Meals Included</h3>
                {[['Breakfast', pkg.meals.breakfast], ['Lunch', pkg.meals.lunch], ['Dinner', pkg.meals.dinner]].map(([m, included]) => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: 'var(--text-sm)' }}>
                    {included ? <CheckCircle size={15} color="var(--success)" /> : <XCircle size={15} color="var(--error)" />}
                    <span style={{ color: included ? 'var(--text-primary)' : 'var(--text-muted)' }}>{m}</span>
                  </div>
                ))}
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.6 }}>{pkg.meals.details}</p>
              </div>
            </div>

            {/* Sightseeing */}
            <div className="card card-padded" style={{ marginBottom: 'var(--space-5)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>Sightseeing Highlights</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
                {pkg.sightseeing.map((s, i) => (
                  <div key={i} style={{ padding: 'var(--space-4)', background: 'var(--bg)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 4 }}>{s.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)', marginBottom: 'var(--space-5)' }}>
              <div className="card card-padded">
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-4)', color: 'var(--success)' }}>✓ Inclusions</h3>
                {pkg.inclusions.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                    <CheckCircle size={15} color="var(--success)" style={{ flexShrink: 0, marginTop: 1 }} />{item}
                  </div>
                ))}
              </div>
              <div className="card card-padded">
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-4)', color: 'var(--error)' }}>✗ Exclusions</h3>
                {pkg.exclusions.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                    <XCircle size={15} color="var(--error)" style={{ flexShrink: 0, marginTop: 1 }} />{item}
                  </div>
                ))}
              </div>
            </div>

            {/* Cancellation */}
            <div className="card card-padded" style={{ marginBottom: 'var(--space-5)', background: '#FEF3C7', border: '1px solid #FDE68A' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 8, color: '#92400E' }}>Cancellation Policy</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: '#78350F', lineHeight: 1.7 }}>{pkg.cancellationPolicy}</p>
            </div>

            {/* Reviews */}
            {pkgReviews.length > 0 && (
              <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
                <div className="card-header"><h2 className="card-title">Customer Reviews</h2><span className="badge badge-primary">{pkgReviews.length} reviews</span></div>
                <div style={{ padding: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                  {pkgReviews.map(r => (
                    <div key={r.id} style={{ paddingBottom: 'var(--space-5)', borderBottom: '1px solid var(--divider)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 36, height: 36, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>{r.customerName[0]}</div>
                          <div>
                            <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>{r.customerName}</div>
                            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{r.date}</div>
                          </div>
                        </div>
                        <RatingStars rating={r.rating} />
                      </div>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{r.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Sticky Booking Panel */}
          <div style={{ position: 'sticky', top: 80 }}>
            <div className="card card-padded">
              <div style={{ marginBottom: 'var(--space-5)', paddingBottom: 'var(--space-5)', borderBottom: '1px solid var(--divider)' }}>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Starting from</div>
                <div style={{ fontSize: 40, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>₹{pkg.adultPrice.toLocaleString('en-IN')}</div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>per person (adult)</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div className="form-group">
                  <label className="form-label"><Calendar size={14} style={{ display: 'inline', marginRight: 4 }} />Travel Date</label>
                  <select className="form-input" value={travelDate} onChange={e => setTravelDate(e.target.value)}>
                    <option value="">Select a date</option>
                    {pkg.availableDates.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                  <div>
                    <label className="form-label">Adults</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '8px 12px', background: 'var(--surface)' }}>
                      <button onClick={() => setAdults(Math.max(1, adults - 1))} className="btn-icon btn-xs"><Minus size={14} /></button>
                      <span style={{ flex: 1, textAlign: 'center', fontWeight: 700 }}>{adults}</span>
                      <button onClick={() => setAdults(adults + 1)} className="btn-icon btn-xs"><Plus size={14} /></button>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Children</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: '8px 12px', background: 'var(--surface)' }}>
                      <button onClick={() => setChildren(Math.max(0, children - 1))} className="btn-icon btn-xs"><Minus size={14} /></button>
                      <span style={{ flex: 1, textAlign: 'center', fontWeight: 700 }}>{children}</span>
                      <button onClick={() => setChildren(children + 1)} className="btn-icon btn-xs"><Plus size={14} /></button>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius)', padding: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: 6 }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{adults} Adult(s) × ₹{pkg.adultPrice.toLocaleString('en-IN')}</span>
                    <span>₹{(adults * pkg.adultPrice).toLocaleString('en-IN')}</span>
                  </div>
                  {children > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: 6 }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{children} Child(ren) × ₹{pkg.childPrice.toLocaleString('en-IN')}</span>
                      <span>₹{(children * pkg.childPrice).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 'var(--text-xl)', borderTop: '1px solid var(--border)', paddingTop: 8, marginTop: 8 }}>
                    <span>Total</span>
                    <span style={{ color: 'var(--primary)' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={handleBook}>
                  Book Now
                </button>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  Free cancellation up to 15 days before travel
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns: '1fr 360px'"] { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: '1fr 1fr'"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CustomerLayout>
  );
}

