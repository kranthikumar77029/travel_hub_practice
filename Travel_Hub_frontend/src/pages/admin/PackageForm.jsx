// Admin - Create / Edit Package - Multi-step form
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2, ChevronRight, ChevronLeft } from 'lucide-react';
import { AdminLayout } from '../../layout/AdminLayout';
import { Button, Input, Textarea, Breadcrumb } from '../../components/common/index';
import { packages } from '../../resources/mockData';
import { useToast } from '../../hooks/useToast';

const STEPS = ['Basic Info', 'Pricing', 'Hotel', 'Transport', 'Meals', 'Sightseeing', 'Itinerary', 'Inclusions', 'Policy'];

const defaultForm = {
  name: '', destination: '', shortDescription: '', description: '', category: 'Adventure',
  days: 5, nights: 4, images: [],
  adultPrice: '', childPrice: '', maxTravellers: 20, availableDates: '', bookingStart: '', bookingEnd: '',
  hotelName: '', hotelLocation: '', roomType: 'Deluxe', nights2: 4, facilities: 'WiFi, Restaurant, Parking',
  transportType: 'Flight + Cab', vehicle: '', pickup: '', drop: '', transportDesc: '',
  breakfast: true, lunch: false, dinner: true, mealDetails: '',
  sightseeing: [{ name: '', description: '' }],
  itinerary: [{ day: 1, title: '', description: '', activities: '', places: '', meals: '', accommodation: '' }],
  inclusions: [''], exclusions: [''],
  cancellationPolicy: '100% refund for cancellations 15 days before travel.',
};

export default function PackageForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const isEdit = !!id;
  const existing = isEdit ? packages.find(p => p.id === +id) : null;

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(() => {
    if (existing) return {
      ...defaultForm,
      name: existing.name, destination: existing.destination, shortDescription: existing.shortDescription,
      description: existing.description, category: existing.category, days: existing.days, nights: existing.nights,
      adultPrice: existing.adultPrice, childPrice: existing.childPrice, maxTravellers: existing.maxTravellers,
      hotelName: existing.hotel?.name, hotelLocation: existing.hotel?.location, roomType: existing.hotel?.roomType,
      sightseeing: existing.sightseeing || [{ name: '', description: '' }],
      itinerary: existing.itinerary || [{ day: 1, title: '', description: '', activities: '', places: '', meals: '', accommodation: '' }],
      inclusions: existing.inclusions || [''],
      exclusions: existing.exclusions || [''],
      cancellationPolicy: existing.cancellationPolicy,
    };
    return defaultForm;
  });

  const update = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = (status) => {
    toast.success(status === 'draft' ? 'Saved as draft!' : 'Package published successfully! 🎉');
    setTimeout(() => navigate('/admin/packages'), 1000);
  };

  const FormSection = ({ title, children }) => (
    <div>
      <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-5)', paddingBottom: 'var(--space-4)', borderBottom: '2px solid var(--primary)', color: 'var(--primary)' }}>{title}</h2>
      {children}
    </div>
  );

  return (
    <AdminLayout>
      <Breadcrumb items={[{ label: 'Admin' }, { label: 'Packages', href: '/admin/packages' }, { label: isEdit ? 'Edit Package' : 'Create Package' }]} />

      <div className="page-header">
        <div>
          <h1 className="page-title">{isEdit ? 'Edit Package' : 'Create New Package'}</h1>
          <p className="page-subtitle">Step {step} of {STEPS.length}: {STEPS[step - 1]}</p>
        </div>
      </div>

      {/* Step Nav */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
        {STEPS.map((s, i) => (
          <button key={i} onClick={() => setStep(i + 1)} style={{
            padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 600,
            background: step === i + 1 ? 'var(--primary)' : i + 1 < step ? 'var(--success)' : 'var(--divider)',
            color: step === i + 1 || i + 1 < step ? 'white' : 'var(--text-secondary)',
            border: 'none', cursor: 'pointer',
          }}>
            {i + 1 < step ? '✓' : i + 1}. {s}
          </button>
        ))}
      </div>

      <div className="card card-padded" style={{ marginBottom: 'var(--space-6)' }}>
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <FormSection title="Basic Information">
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <Input label="Package Name *" value={form.name} onChange={e => update('name', e.target.value)} placeholder="e.g. Manali Adventure Escape" />
                <Input label="Destination *" value={form.destination} onChange={e => update('destination', e.target.value)} placeholder="e.g. Manali" />
              </div>
              <Textarea label="Short Description *" value={form.shortDescription} onChange={e => update('shortDescription', e.target.value)} placeholder="Brief 1-2 sentence description shown on listing cards" style={{ minHeight: 80 }} />
              <Textarea label="Detailed Description *" value={form.description} onChange={e => update('description', e.target.value)} placeholder="Full detailed description of the package" />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select className="form-input" value={form.category} onChange={e => update('category', e.target.value)}>
                    {['Adventure', 'Beach', 'Nature', 'Cultural', 'Spiritual', 'Honeymoon', 'Family'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <Input label="Duration (Days)" type="number" value={form.days} onChange={e => update('days', +e.target.value)} min={1} />
                <Input label="Nights" type="number" value={form.nights} onChange={e => update('nights', +e.target.value)} min={0} />
              </div>
              <div>
                <label className="form-label">Package Images (URLs)</label>
                <Textarea value={form.images.join('\n')} onChange={e => update('images', e.target.value.split('\n').filter(Boolean))} placeholder="Enter image URLs, one per line" style={{ minHeight: 80 }} />
              </div>
            </div>
          </FormSection>
        )}

        {/* Step 2: Pricing */}
        {step === 2 && (
          <FormSection title="Pricing & Availability">
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-5)' }}>
                <Input label="Adult Price (₹) *" type="number" value={form.adultPrice} onChange={e => update('adultPrice', e.target.value)} placeholder="15000" />
                <Input label="Child Price (₹) *" type="number" value={form.childPrice} onChange={e => update('childPrice', e.target.value)} placeholder="10000" />
                <Input label="Max Travellers" type="number" value={form.maxTravellers} onChange={e => update('maxTravellers', e.target.value)} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <Input label="Booking Start Date" type="date" value={form.bookingStart} onChange={e => update('bookingStart', e.target.value)} />
                <Input label="Booking End Date" type="date" value={form.bookingEnd} onChange={e => update('bookingEnd', e.target.value)} />
              </div>
              <div>
                <label className="form-label">Available Travel Dates</label>
                <Textarea value={form.availableDates} onChange={e => update('availableDates', e.target.value)} placeholder="Enter dates like 2025-12-15, 2025-12-20, 2026-01-05 (comma-separated)" style={{ minHeight: 80 }} />
              </div>
            </div>
          </FormSection>
        )}

        {/* Step 3: Hotel */}
        {step === 3 && (
          <FormSection title="Hotel Details">
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <Input label="Hotel Name *" value={form.hotelName} onChange={e => update('hotelName', e.target.value)} placeholder="e.g. The Snow Palace" />
                <Input label="Hotel Location" value={form.hotelLocation} onChange={e => update('hotelLocation', e.target.value)} placeholder="e.g. Mall Road, Manali" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <div className="form-group">
                  <label className="form-label">Room Type</label>
                  <select className="form-input" value={form.roomType} onChange={e => update('roomType', e.target.value)}>
                    {['Standard', 'Deluxe', 'Suite', 'Pool Villa', 'Royal Suite', 'Houseboat Suite'].map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <Input label="Number of Nights" type="number" value={form.nights2} onChange={e => update('nights2', e.target.value)} />
              </div>
              <Input label="Facilities (comma-separated)" value={form.facilities} onChange={e => update('facilities', e.target.value)} placeholder="WiFi, Restaurant, Spa, Pool" />
            </div>
          </FormSection>
        )}

        {/* Step 4: Transport */}
        {step === 4 && (
          <FormSection title="Transportation">
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <div className="form-group">
                  <label className="form-label">Transport Type</label>
                  <select className="form-input" value={form.transportType} onChange={e => update('transportType', e.target.value)}>
                    {['Flight + Cab', 'Train + Cab', 'Private Car', 'Bus', 'Tempo Traveller', 'Flight'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <Input label="Vehicle Type" value={form.vehicle} onChange={e => update('vehicle', e.target.value)} placeholder="e.g. Economy Flight + SUV" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                <Input label="Pickup Location" value={form.pickup} onChange={e => update('pickup', e.target.value)} placeholder="e.g. Your Home City" />
                <Input label="Drop Location" value={form.drop} onChange={e => update('drop', e.target.value)} placeholder="e.g. Manali Hotel" />
              </div>
              <Textarea label="Transport Description" value={form.transportDesc} onChange={e => update('transportDesc', e.target.value)} placeholder="Describe the transportation arrangements in detail" />
            </div>
          </FormSection>
        )}

        {/* Step 5: Meals */}
        {step === 5 && (
          <FormSection title="Meals & Food">
            <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
                {[['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner']].map(([key, label]) => (
                  <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 'var(--text-base)', fontWeight: 600 }}>
                    <input type="checkbox" checked={form[key]} onChange={e => update(key, e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--primary)' }} />
                    {label}
                  </label>
                ))}
              </div>
              <Textarea label="Additional Food Details" value={form.mealDetails} onChange={e => update('mealDetails', e.target.value)} placeholder="Describe what meals are included, any dietary options, etc." />
            </div>
          </FormSection>
        )}

        {/* Step 6: Sightseeing */}
        {step === 6 && (
          <FormSection title="Sightseeing Locations">
            {form.sightseeing.map((s, i) => (
              <div key={i} style={{ padding: 'var(--space-5)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)', position: 'relative' }}>
                <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                  <Input label={`Location ${i + 1} Name`} value={s.name} onChange={e => { const arr = [...form.sightseeing]; arr[i] = { ...arr[i], name: e.target.value }; update('sightseeing', arr); }} />
                  <Textarea label="Description" value={s.description} onChange={e => { const arr = [...form.sightseeing]; arr[i] = { ...arr[i], description: e.target.value }; update('sightseeing', arr); }} style={{ minHeight: 70 }} />
                </div>
                {form.sightseeing.length > 1 && (
                  <button onClick={() => update('sightseeing', form.sightseeing.filter((_, j) => j !== i))} style={{ position: 'absolute', top: 12, right: 12 }} className="btn-icon"><Trash2 size={15} color="var(--error)" /></button>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => update('sightseeing', [...form.sightseeing, { name: '', description: '' }])}><Plus size={15} /> Add Location</Button>
          </FormSection>
        )}

        {/* Step 7: Itinerary */}
        {step === 7 && (
          <FormSection title="Day-wise Itinerary">
            {form.itinerary.map((day, i) => (
              <div key={i} style={{ padding: 'var(--space-5)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)', position: 'relative' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: 'var(--space-4)', fontSize: 'var(--text-base)' }}>Day {i + 1}</div>
                <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                  <Input label="Day Title" value={day.title} onChange={e => { const arr = [...form.itinerary]; arr[i] = { ...arr[i], title: e.target.value }; update('itinerary', arr); }} />
                  <Textarea label="Description" value={day.description} onChange={e => { const arr = [...form.itinerary]; arr[i] = { ...arr[i], description: e.target.value }; update('itinerary', arr); }} style={{ minHeight: 70 }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                    <Input label="Activities" value={day.activities} onChange={e => { const arr = [...form.itinerary]; arr[i] = { ...arr[i], activities: e.target.value }; update('itinerary', arr); }} placeholder="Comma-separated" />
                    <Input label="Places to Visit" value={day.places} onChange={e => { const arr = [...form.itinerary]; arr[i] = { ...arr[i], places: e.target.value }; update('itinerary', arr); }} placeholder="Comma-separated" />
                    <Input label="Meals" value={day.meals} onChange={e => { const arr = [...form.itinerary]; arr[i] = { ...arr[i], meals: e.target.value }; update('itinerary', arr); }} placeholder="e.g. Breakfast, Dinner" />
                    <Input label="Accommodation" value={day.accommodation} onChange={e => { const arr = [...form.itinerary]; arr[i] = { ...arr[i], accommodation: e.target.value }; update('itinerary', arr); }} placeholder="Hotel name or null" />
                  </div>
                </div>
                {form.itinerary.length > 1 && (
                  <button onClick={() => update('itinerary', form.itinerary.filter((_, j) => j !== i))} style={{ position: 'absolute', top: 12, right: 12 }} className="btn-icon"><Trash2 size={15} color="var(--error)" /></button>
                )}
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => update('itinerary', [...form.itinerary, { day: form.itinerary.length + 1, title: '', description: '', activities: '', places: '', meals: '', accommodation: '' }])}><Plus size={15} /> Add Day</Button>
          </FormSection>
        )}

        {/* Step 8: Inclusions & Exclusions */}
        {step === 8 && (
          <FormSection title="Inclusions & Exclusions">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
              <div>
                <h3 style={{ fontWeight: 700, color: 'var(--success)', marginBottom: 'var(--space-4)' }}>✓ Inclusions</h3>
                {form.inclusions.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <input className="form-input" value={item} onChange={e => { const arr = [...form.inclusions]; arr[i] = e.target.value; update('inclusions', arr); }} placeholder={`Inclusion ${i + 1}`} />
                    {form.inclusions.length > 1 && <button className="btn-icon btn-sm" onClick={() => update('inclusions', form.inclusions.filter((_, j) => j !== i))}><Trash2 size={14} color="var(--error)" /></button>}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => update('inclusions', [...form.inclusions, ''])}><Plus size={14} /> Add</Button>
              </div>
              <div>
                <h3 style={{ fontWeight: 700, color: 'var(--error)', marginBottom: 'var(--space-4)' }}>✗ Exclusions</h3>
                {form.exclusions.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <input className="form-input" value={item} onChange={e => { const arr = [...form.exclusions]; arr[i] = e.target.value; update('exclusions', arr); }} placeholder={`Exclusion ${i + 1}`} />
                    {form.exclusions.length > 1 && <button className="btn-icon btn-sm" onClick={() => update('exclusions', form.exclusions.filter((_, j) => j !== i))}><Trash2 size={14} color="var(--error)" /></button>}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => update('exclusions', [...form.exclusions, ''])}><Plus size={14} /> Add</Button>
              </div>
            </div>
          </FormSection>
        )}

        {/* Step 9: Cancellation Policy */}
        {step === 9 && (
          <FormSection title="Cancellation & Refund Policy">
            <Textarea label="Cancellation Policy *" value={form.cancellationPolicy} onChange={e => update('cancellationPolicy', e.target.value)} style={{ minHeight: 150 }} hint="Describe the full cancellation and refund policy in detail." />
            <div style={{ marginTop: 'var(--space-6)', padding: 'var(--space-5)', background: 'var(--primary-light)', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary)' }}>
              <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-4)', color: 'var(--primary)' }}>📋 Package Summary</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
                {[['Name', form.name], ['Destination', form.destination], ['Category', form.category], ['Duration', `${form.days} Days / ${form.nights} Nights`], ['Adult Price', `₹${form.adultPrice}`], ['Max Travellers', form.maxTravellers], ['Hotel', form.hotelName], ['Transport', form.transportType], ['Meals', [form.breakfast && 'Breakfast', form.lunch && 'Lunch', form.dinner && 'Dinner'].filter(Boolean).join(', ')], ['Sightseeing Spots', form.sightseeing.length], ['Itinerary Days', form.itinerary.length]].map(([l, v]) => v && (
                  <div key={l}><span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{l}:</span> <span style={{ fontWeight: 600 }}>{v}</span></div>
                ))}
              </div>
            </div>
          </FormSection>
        )}
      </div>

      {/* Nav Buttons */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'space-between' }}>
        <div>
          {step > 1 && <Button variant="outline" onClick={() => setStep(s => s - 1)}><ChevronLeft size={16} /> Previous</Button>}
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <Button variant="ghost" onClick={() => handleSubmit('draft')}>Save as Draft</Button>
          {step < STEPS.length ? (
            <Button variant="primary" onClick={() => setStep(s => s + 1)}>Next <ChevronRight size={16} /></Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => toast.info('Preview mode')}>Preview</Button>
              <Button variant="success" onClick={() => handleSubmit('published')}>✓ Publish Package</Button>
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

