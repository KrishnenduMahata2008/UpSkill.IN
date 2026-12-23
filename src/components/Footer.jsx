import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useApp();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Subscribed! Weekly DSA sheets & batch alerts sent to your inbox.');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ color: '#fff', marginBottom: 14 }}>
              <span className="brand-mark">&lt;CW/&gt;</span>
              <span>
                Code<em style={{ color: '#A5B4FC' }}>Wallah</em>
              </span>
            </Link>
            <p style={{ fontSize: 13.5, lineHeight: 1.7, color: '#94A3B8', maxWidth: 320, marginBottom: 16 }}>
              Affordable, high-energy coding education in Hinglish &amp; English. Built for students targeting software engineering, AI, and full-stack careers.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: '#94A3B8' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <MapPin size={14} color="#818CF8" /> Noida &amp; Bengaluru, India
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Mail size={14} color="#818CF8" /> support@codewallah.demo
              </span>
            </div>
          </div>

          <div>
            <h4>Popular Tracks</h4>
            <ul>
              <li><Link to="/batches?track=dsa">DSA &amp; Competitive Programming</Link></li>
              <li><Link to="/batches?track=web">Full Stack Web (MERN / Next.js)</Link></li>
              <li><Link to="/batches?track=ai">Data Science, ML &amp; GenAI</Link></li>
              <li><Link to="/batches?track=system">System Design (LLD + HLD)</Link></li>
              <li><Link to="/batches?track=devops">Cloud, Docker &amp; DevOps</Link></li>
            </ul>
          </div>

          <div>
            <h4>Student Portal</h4>
            <ul>
              <li><Link to="/dashboard">My Enrolled Batches</Link></li>
              <li><Link to="/tests">Free Quizzes &amp; Test Series</Link></li>
              <li><Link to="/batches?track=foundation">Free Starter Courses</Link></li>
              <li><Link to="/learn/arjun-dsa-2026/dsa-1">Try Lecture Player Demo</Link></li>
            </ul>
          </div>

          <div>
            <h4>Free Weekly DSA Sheet</h4>
            <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 12 }}>
              Get 10 curated interview problems &amp; free live class reminders every Sunday.
            </p>
            <form className="footer-newsletter" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: 12, color: '#86EFAC' }}>
              <ShieldCheck size={14} /> Zero spam. Demo educational platform.
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 CodeWallah Learning Pvt. Ltd. (Demo EdTech Project)</span>
          <span>Made with React + Vite for learners across India</span>
        </div>
      </div>
    </footer>
  );
}
