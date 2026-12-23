import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Tag, ShieldCheck, CheckCircle2, Smartphone, CreditCard, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function EnrollModal() {
  const { enrollModal, closeEnrollModal, enrollInCourse, showToast } = useApp();
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [payMethod, setPayMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const course = enrollModal.course;

  useEffect(() => {
    setCoupon('');
    setAppliedCoupon(null);
    setProcessing(false);
  }, [course?.id]);

  if (!enrollModal.open || !course) return null;

  const isFree = course.price === 0;
  let discountAmt = 0;
  if (appliedCoupon === 'CODE500') discountAmt = Math.min(500, course.price);
  if (appliedCoupon === 'WELCOME20') discountAmt = Math.round(course.price * 0.2);
  const finalPrice = Math.max(0, course.price - discountAmt);

  const handleApplyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === 'CODE500' || code === 'WELCOME20') {
      setAppliedCoupon(code);
      showToast(`Coupon ${code} applied!`);
    } else {
      showToast('Try CODE500 or WELCOME20!', 'info');
    }
  };

  const handleConfirm = () => {
    setProcessing(true);
    setTimeout(() => {
      enrollInCourse(course);
      setProcessing(false);
      const firstLectureId = course.modules[0]?.lectures[0]?.id;
      if (firstLectureId) navigate(`/learn/${course.id}/${firstLectureId}`);
    }, 650);
  };

  return (
    <div className="modal-backdrop" onClick={closeEnrollModal}>
      <div className="modal-card" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>
              {isFree ? 'Enroll for Free' : 'Batch Checkout Summary'}
            </h3>
            <p style={{ fontSize: 12.5, color: '#64748B' }}>Instant access to lectures, DPPs &amp; notes</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={closeEnrollModal} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ background: '#F8F7FF', border: '1px solid #DDD6FE', borderRadius: 12, padding: 14, marginBottom: 18 }}>
            <span className="badge badge-brand" style={{ marginBottom: 6 }}>{course.trackLabel}</span>
            <h4 style={{ fontSize: 15.5, fontWeight: 700, color: '#0F172A' }}>{course.title}</h4>
            <p style={{ fontSize: 12.5, color: '#64748B', marginTop: 3 }}>
              Mentor: {course.mentor.name} • {course.validity} • {course.language}
            </p>
          </div>

          {!isFree && (
            <>
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Tag size={14} color="#5A4BDA" /> Apply Coupon Code
                </label>
                <div className="coupon-row">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="CODE500 or WELCOME20"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button type="button" className="btn btn-outline" onClick={handleApplyCoupon}>
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <p style={{ fontSize: 12, color: '#059669', fontWeight: 600, marginTop: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <CheckCircle2 size={14} /> {appliedCoupon} applied — you save ₹{discountAmt}!
                  </p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Select Demo Payment Method</label>
                <div className="pay-method-grid">
                  {[
                    { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                    { id: 'card', label: 'Card', icon: CreditCard },
                    { id: 'net', label: 'NetBank', icon: Building2 },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPayMethod(m.id)}
                      style={{
                        border: payMethod === m.id ? '2px solid #5A4BDA' : '1px solid #CBD5E1',
                        background: payMethod === m.id ? '#EFEDFF' : '#fff',
                        borderRadius: 10,
                        padding: '10px 8px',
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: payMethod === m.id ? '#4536C4' : '#334155',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <m.icon size={16} />
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: 14, marginTop: 12, marginBottom: 16, fontSize: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: '#64748B' }}>
              <span>Batch MRP</span>
              <span style={{ textDecoration: 'line-through' }}>₹{course.originalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: '#059669' }}>
              <span>CodeWallah Discount</span>
              <span>-₹{(course.originalPrice - course.price + discountAmt).toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800, color: '#0F172A', paddingTop: 8, borderTop: '1px dashed #CBD5E1' }}>
              <span>Total Payable</span>
              <span>{finalPrice === 0 ? 'FREE (₹0)' : `₹${finalPrice.toLocaleString('en-IN')}`}</span>
            </div>
          </div>

          <button
            className="btn btn-primary btn-block btn-lg"
            onClick={handleConfirm}
            disabled={processing}
          >
            {processing
              ? 'Activating Batch...'
              : isFree
                ? 'Unlock Free Batch Now'
                : `Demo Pay ₹${finalPrice.toLocaleString('en-IN')} & Start Learning`}
          </button>

          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12, fontSize: 12, color: '#64748B' }}>
            <ShieldCheck size={14} color="#059669" /> Simulated checkout — zero real payment charged.
          </p>
        </div>
      </div>
    </div>
  );
}
