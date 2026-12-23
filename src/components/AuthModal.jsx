import { useState, useEffect } from 'react';
import { X, Sparkles, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AuthModal() {
  const { authModal, closeAuthModal, login } = useApp();
  const [tab, setTab] = useState(authModal.mode || 'login');
  const [method, setMethod] = useState('phone');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (authModal.open) {
      setTab(authModal.mode || 'login');
      setOtpSent(false);
    }
  }, [authModal.open, authModal.mode]);

  if (!authModal.open) return null;

  const isSignup = tab === 'signup';

  const handleDemoLogin = () => {
    login({
      name: 'Krish Sharma',
      email: 'krish@codewallah.demo',
      phone: '+91 98765 43210',
      goal: 'DSA & Full Stack Placement',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (method === 'phone' && !otpSent) {
      setOtpSent(true);
      setOtp('2468');
      return;
    }
    const displayName = name.trim() || (email ? email.split('@')[0] : 'CodeWallah Learner');
    login({
      name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
      email: email || 'student@codewallah.demo',
      phone: phone ? `+91 ${phone}` : '+91 98765 43210',
      goal: 'Software Engineering Track',
    });
    setOtpSent(false);
    setOtp('');
  };

  return (
    <div className="modal-backdrop" onClick={closeAuthModal}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3 style={{ fontSize: 19, fontWeight: 800, color: '#0F172A' }}>
              {isSignup ? 'Join CodeWallah Free' : 'Welcome Back, Coder!'}
            </h3>
            <p style={{ fontSize: 12.5, color: '#64748B', marginTop: 2 }}>
              Demo login — your batches &amp; progress save locally
            </p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={closeAuthModal} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, background: '#F1F5F9', padding: 4, borderRadius: 10, marginBottom: 18 }}>
            <button
              type="button"
              className={`btn btn-sm ${tab === 'login' ? 'btn-primary' : ''}`}
              style={tab !== 'login' ? { color: '#475569' } : undefined}
              onClick={() => { setTab('login'); setOtpSent(false); }}
            >
              Login
            </button>
            <button
              type="button"
              className={`btn btn-sm ${tab === 'signup' ? 'btn-primary' : ''}`}
              style={tab !== 'signup' ? { color: '#475569' } : undefined}
              onClick={() => { setTab('signup'); setOtpSent(false); }}
            >
              Register Free
            </button>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-block"
            style={{ marginBottom: 16 }}
            onClick={handleDemoLogin}
          >
            <Sparkles size={16} /> One-Click Demo Student Login
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, fontSize: 12, color: '#94A3B8' }}>
            <span style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
            OR CONTINUE WITH
            <span style={{ flex: 1, height: 1, background: '#E2E8F0' }} />
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button
              type="button"
              className={`pill-btn ${method === 'phone' ? 'active' : ''}`}
              onClick={() => { setMethod('phone'); setOtpSent(false); }}
            >
              Mobile OTP
            </button>
            <button
              type="button"
              className={`pill-btn ${method === 'email' ? 'active' : ''}`}
              onClick={() => setMethod('email')}
            >
              Email
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Rohan Verma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            {method === 'phone' ? (
              <>
                <div className="form-group">
                  <label className="form-label">Mobile Number (+91)</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                  />
                </div>
                {otpSent && (
                  <div className="form-group">
                    <label className="form-label">Enter 4-Digit Demo OTP (auto-filled)</label>
                    <input
                      type="text"
                      className="form-input"
                      style={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', textAlign: 'center' }}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 6 }}>
              {method === 'phone' && !otpSent
                ? 'Send Demo OTP'
                : isSignup
                  ? 'Create Student Account'
                  : 'Login to Dashboard'}
            </button>
          </form>

          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14, fontSize: 12, color: '#64748B' }}>
            <ShieldCheck size={14} color="#059669" /> No real SMS or password stored on any server.
          </p>
        </div>
      </div>
    </div>
  );
}
