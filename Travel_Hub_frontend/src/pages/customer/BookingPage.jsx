// Booking Flow Page
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CreditCard, Smartphone, Building, Download } from 'lucide-react';
import { CustomerLayout } from '../../layout/CustomerLayout';
import { StepIndicator, Button, Input, EmptyState } from '../../components/common/index';
import { packages } from '../../resources/mockData';
import { useToast } from '../../hooks/useToast';
import { Link } from 'react-router-dom';

const STEPS = ['Trip Details', 'Traveller Info', 'Summary', 'Payment', 'Confirmation'];

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { currentBooking } = useSelector(s => s.booking);
  const { user } = useSelector(s => s.auth);

  const pkg = packages.find(p => p.id === +id);
  const booking = currentBooking || { package: pkg, travelDate: pkg?.availableDates?.[0], adults: 2, children: 0, totalPrice: pkg ? pkg.adultPrice * 2 : 0 };

  const [step, setStep] = useState(1);
  const [travellers, setTravellers] = useState([{ name: user?.name || '', age: '', gender: 'Male', passport: '' }]);
  const [contact, setContact] = useState({ phone: user?.phone || '', email: user?.email || '', address: '' });
  const [coupon, setCoupon] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [bookingId] = useState(`TH-${Math.floor(100 + Math.random() * 900)}`);
  const [processing, setProcessing] = useState(false);

  if (!pkg) return (
    <CustomerLayout>
      <EmptyState title="Package not found" action={<Link to="/packages" className="btn btn-primary">Browse Packages</Link>} />
    </CustomerLayout>
  );

  const handleNext = () => {
    if (step === 2 && !contact.phone) { toast.error('Please enter contact phone number'); return; }
    setStep(s => s + 1);
    window.scrollTo(0, 0);
  };

  const handlePayment = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
    setStep(5);
    toast.success('Booking confirmed! 🎉');
  };

  const addTraveller = () => setTravellers([...travellers, { name: '', age: '', gender: 'Male', passport: '' }]);
  const updateTraveller = (i, field, val) => setTravellers(prev => prev.map((t, j) => j === i ? { ...t, [field]: val } : t));

  if (step === 5) return (
    <CustomerLayout>
      <div className="container" style={{ padding: 'var(--space-12) var(--space-6)', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ width: 80, height: 80, background: 'var(--success-bg)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-6)' }}>
            <span style={{ fontSize: 40 }}>✅</span>
          </div>
          <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--success)', marginBottom: 'var(--space-3)' }}>Booking Confirmed!</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-6)' }}>Your adventure awaits! Get ready for an unforgettable experience.</p>

          <div className="card card-padded" style={{ marginBottom: 'var(--space-6)', textAlign: 'left' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
              {[['Booking ID', bookingId], ['Package', pkg.name], ['Destination', pkg.destination], ['Travel Date', booking.travelDate], ['Travellers', `${booking.adults} Adults, ${booking.children} Children`], ['Total Amount', `₹${booking.totalPrice.toLocaleString('en-IN')}`]].map(([label, value]) => (
                <div key={label}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontWeight: 700, fontSize: 'var(--text-base)' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary" onClick={() => window.print()}><Download size={16} /> Download Invoice</Button>
            <Link to="/customer/bookings" className="btn btn-outline">View My Bookings</Link>
            <Link to="/packages" className="btn btn-ghost">Explore More</Link>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );

  return (
    <CustomerLayout>
      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: 'var(--space-6)' }}>Book Your Trip</h1>

        <StepIndicator steps={STEPS} currentStep={step} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--space-8)', alignItems: 'start' }}>
          {/* Left */}
          <div className="card card-padded">
            {/* Step 1: Trip Details */}
            {step === 1 && (
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-5)' }}>Trip Details</h2>
                <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
                  <div style={{ padding: 'var(--space-4)', background: 'var(--primary-light)', borderRadius: 'var(--radius)', border: '1px solid var(--primary)' }}>
                    <div style={{ fontWeight: 700, fontSize: 'var(--text-lg)', color: 'var(--primary)' }}>{pkg.name}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>{pkg.destination} • {pkg.duration}</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                    <Input label="Travel Date" type="date" value={booking.travelDate} readOnly />
                    <Input label="Adults" type="number" value={booking.adults} readOnly />
                    {booking.children > 0 && <Input label="Children" type="number" value={booking.children} readOnly />}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Traveller Info */}
            {step === 2 && (
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-5)' }}>Traveller Information</h2>
                {travellers.map((t, i) => (
                  <div key={i} style={{ marginBottom: 'var(--space-6)', padding: 'var(--space-5)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)' }}>
                    <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, marginBottom: 'var(--space-4)', color: 'var(--primary)' }}>Traveller {i + 1}</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                      <Input label="Full Name" value={t.name} onChange={e => updateTraveller(i, 'name', e.target.value)} placeholder="As per ID proof" />
                      <Input label="Age" type="number" value={t.age} onChange={e => updateTraveller(i, 'age', e.target.value)} />
                      <div className="form-group">
                        <label className="form-label">Gender</label>
                        <select className="form-input" value={t.gender} onChange={e => updateTraveller(i, 'gender', e.target.value)}>
                          <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                      </div>
                      <Input label="Passport/Aadhar (Optional)" value={t.passport} onChange={e => updateTraveller(i, 'passport', e.target.value)} />
                    </div>
                  </div>
                ))}
                {travellers.length < booking.adults + booking.children && (
                  <Button variant="outline" size="sm" onClick={addTraveller}>+ Add Traveller</Button>
                )}
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, margin: 'var(--space-6) 0 var(--space-4)' }}>Contact Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                  <Input label="Email Address" type="email" value={contact.email} onChange={e => setContact(c => ({ ...c, email: e.target.value }))} />
                  <Input label="Phone Number" value={contact.phone} onChange={e => setContact(c => ({ ...c, phone: e.target.value }))} />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <Input label="Address" value={contact.address} onChange={e => setContact(c => ({ ...c, address: e.target.value }))} placeholder="Your address" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Summary */}
            {step === 3 && (
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-5)' }}>Booking Summary</h2>
                <img src={pkg.image} alt="" style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-5)' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
                  {[['Package', pkg.name], ['Destination', pkg.destination], ['Duration', pkg.duration], ['Travel Date', booking.travelDate], ['Adults', booking.adults], ['Children', booking.children]].map(([l, v]) => (
                    <div key={l}><div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 2 }}>{l}</div><div style={{ fontWeight: 600 }}>{v}</div></div>
                  ))}
                </div>
                <div style={{ marginBottom: 'var(--space-5)' }}>
                  <label className="form-label">Have a Coupon Code?</label>
                  <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                    <input className="form-input" value={coupon} onChange={e => setCoupon(e.target.value)} placeholder="Enter coupon code" style={{ flex: 1 }} />
                    <Button variant="outline" onClick={() => toast.info('Coupon NEWUSER500 applied! Saving ₹500')}>Apply</Button>
                  </div>
                </div>
                <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-md)', padding: 'var(--space-5)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 'var(--text-sm)' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{booking.adults} Adults × ₹{pkg.adultPrice.toLocaleString('en-IN')}</span>
                    <span>₹{(booking.adults * pkg.adultPrice).toLocaleString('en-IN')}</span>
                  </div>
                  {booking.children > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 'var(--text-sm)' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>{booking.children} Children × ₹{pkg.childPrice.toLocaleString('en-IN')}</span>
                      <span>₹{(booking.children * pkg.childPrice).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xl)', fontWeight: 800, borderTop: '2px solid var(--border)', paddingTop: 'var(--space-4)', marginTop: 'var(--space-3)' }}>
                    <span>Total Amount</span>
                    <span style={{ color: 'var(--primary)' }}>₹{booking.totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-5)' }}>Payment</h2>
                <div style={{ display: 'grid', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
                  {[['upi', <Smartphone size={20} />, 'UPI Payment', 'GPay, PhonePe, Paytm'], ['card', <CreditCard size={20} />, 'Credit / Debit Card', 'Visa, Mastercard, RuPay'], ['netbanking', <Building size={20} />, 'Net Banking', 'All major banks']].map(([val, icon, label, sub]) => (
                    <label key={val} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-4)', border: `2px solid ${paymentMethod === val ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 'var(--radius-md)', cursor: 'pointer', background: paymentMethod === val ? 'var(--primary-light)' : 'var(--surface)', transition: 'all var(--transition)' }}>
                      <input type="radio" name="payment" value={val} checked={paymentMethod === val} onChange={() => setPaymentMethod(val)} style={{ accentColor: 'var(--primary)' }} />
                      <span style={{ color: 'var(--primary)' }}>{icon}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{label}</div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{sub}</div>
                      </div>
                    </label>
                  ))}
                </div>
                {paymentMethod === 'upi' && (
                  <Input label="UPI ID" value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@upi" />
                )}
                {paymentMethod === 'card' && (
                  <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                    <Input label="Card Number" placeholder="1234 5678 9012 3456" />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                      <Input label="Expiry (MM/YY)" placeholder="MM/YY" />
                      <Input label="CVV" placeholder="***" type="password" />
                    </div>
                    <Input label="Cardholder Name" placeholder="Name on card" />
                  </div>
                )}
                <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: 'var(--radius)', padding: 'var(--space-4)', marginTop: 'var(--space-5)', fontSize: 'var(--text-sm)', color: '#166534' }}>
                  🔒 Your payment is 100% secure with 256-bit SSL encryption. We do not store your card details.
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-6)', justifyContent: 'space-between' }}>
              {step > 1 && <Button variant="outline" onClick={() => setStep(s => s - 1)}>← Back</Button>}
              {step < 4 ? (
                <Button variant="primary" onClick={handleNext} style={{ marginLeft: 'auto' }}>Continue →</Button>
              ) : (
                <Button variant="success" onClick={handlePayment} style={{ marginLeft: 'auto' }} disabled={processing}>
                  {processing ? '⏳ Processing...' : `Pay ₹${booking.totalPrice.toLocaleString('en-IN')}`}
                </Button>
              )}
            </div>
          </div>

          {/* Right: Summary Panel */}
          <div className="card card-padded" style={{ position: 'sticky', top: 80 }}>
            <img src={pkg.image} alt="" style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 'var(--radius)', marginBottom: 'var(--space-4)' }} />
            <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{pkg.name}</h3>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>{pkg.destination} • {pkg.duration}</div>
            <div style={{ borderTop: '1px solid var(--divider)', paddingTop: 'var(--space-4)' }}>
              {[['Travel Date', booking.travelDate], ['Adults', booking.adults], ['Children', booking.children]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: 8 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{l}</span>
                  <span style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 'var(--text-xl)', borderTop: '1px solid var(--border)', paddingTop: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{booking.totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          div[style*="gridTemplateColumns: '1fr 320px'"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </CustomerLayout>
  );
}

