import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Code2,
  Globe,
  Brain,
  Layers,
  Cloud,
  Terminal,
  FileSpreadsheet,
  Wallet,
  MessageSquareCode,
  Rocket,
  Star,
  ChevronDown,
  Trophy,
  Sparkles,
  Users,
  Clock,
  Zap,
  ShieldCheck,
  LogIn,
  UserPlus,
  Flame,
  LayoutDashboard,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { QUIZZES } from '../data/quizzes';
import {
  HOME_CATEGORIES,
  PLATFORM_STATS,
  TOP_RESULTS,
  WHY_FEATURES,
  TESTIMONIALS,
  FAQS,
  HIRING_PARTNERS,
  STAR_MENTORS,
} from '../data/homeData';
import { useApp } from '../context/AppContext';
import BatchCard from '../components/BatchCard';

const CAT_ICONS = {
  dsa: Code2,
  web: Globe,
  ai: Brain,
  system: Layers,
  devops: Cloud,
  excel: FileSpreadsheet,
  foundation: Terminal,
};

const WHY_ICONS = {
  wallet: Wallet,
  code: Code2,
  message: MessageSquareCode,
  rocket: Rocket,
};

export default function HomePage() {
  const { user, streakDays, xpPoints, enrolledIds, openAuthModal, login } = useApp();
  const [openFaq, setOpenFaq] = useState(0);
  const [quickPhone, setQuickPhone] = useState('');
  const navigate = useNavigate();

  const featured = COURSES.slice(0, 6);
  const featuredTests = QUIZZES.slice(0, 3);

  const handleQuickStart = (e) => {
    e.preventDefault();
    const cleaned = quickPhone.replace(/\D/g, '').slice(0, 10);
    if (cleaned.length >= 10) {
      login({
        name: 'New Coder',
        email: 'learner@codewallah.demo',
        phone: `+91 ${cleaned}`,
        goal: 'Placement & Coding Mastery',
      });
      setQuickPhone('');
      navigate('/dashboard');
    } else {
      openAuthModal('signup');
    }
  };

  return (
    <main>
      {/* HERO */}
      <section className="hero hero-grid-bg">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={14} /> India’s #1 Affordable Coding &amp; Test Platform
            </div>
            <h1>
              Bharat’s Most Trusted Way to Master{' '}
              <span className="highlight">Coding &amp; Tech</span>
            </h1>
            <p className="hero-sub">
              Crack product-based SDE roles with structured Hinglish batches, All-India mock test series, daily practice problems (DPPs), and 15-min doubt support.
            </p>

            {/* Front-Screen Register / Login Card */}
            {user ? (
              <div className="hero-auth-card hero-auth-signedin">
                <div className="hero-user-info">
                  <div className="user-avatar" style={{ width: 42, height: 42, fontSize: 15 }}>
                    {user.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <strong>Welcome back, {user.name.split(' ')[0]}!</strong>
                    <span className="hero-user-meta">
                      <Flame size={13} color="#D97706" /> {streakDays}d Streak •{' '}
                      <Zap size={13} color="#5A4BDA" /> {xpPoints} XP • {enrolledIds.length} Batches
                    </span>
                  </div>
                </div>
                <div className="hero-auth-btns">
                  <Link to="/dashboard" className="btn btn-primary btn-sm">
                    <LayoutDashboard size={15} /> My Dashboard
                  </Link>
                  <Link to="/tests" className="btn btn-secondary btn-sm">
                    <Trophy size={15} /> Take a Test
                  </Link>
                </div>
              </div>
            ) : (
              <div className="hero-auth-card">
                <div className="hero-auth-head">
                  <span className="hero-auth-title">
                    <ShieldCheck size={15} color="#059669" /> Free Student Portal — Start in 10 Seconds
                  </span>
                  <div className="hero-auth-inline-links">
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openAuthModal('login')}
                    >
                      <LogIn size={14} /> Login
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => openAuthModal('signup')}
                    >
                      <UserPlus size={14} /> Register Free
                    </button>
                  </div>
                </div>

                <form className="hero-quick-form" onSubmit={handleQuickStart}>
                  <div className="hero-phone-input">
                    <span className="country-code">+91</span>
                    <input
                      type="tel"
                      placeholder="Enter mobile number to register..."
                      value={quickPhone}
                      onChange={(e) => setQuickPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      maxLength={10}
                    />
                  </div>
                  <button type="submit" className="btn btn-dark">
                    Get Started <ArrowRight size={15} />
                  </button>
                </form>

                <div className="hero-auth-foot">
                  <span>Instant access to 2 FREE batches &amp; 6 mock tests</span>
                  <button
                    type="button"
                    className="link-action"
                    onClick={() =>
                      login({
                        name: 'Krish Sharma',
                        email: 'krish@codewallah.demo',
                        phone: '+91 98765 43210',
                        goal: 'DSA & Full Stack Placement',
                      })
                    }
                  >
                    Try Demo Account →
                  </button>
                </div>
              </div>
            )}

            <div className="hero-cta">
              <Link to="/batches" className="btn btn-primary btn-lg">
                Explore All Batches <ArrowRight size={18} />
              </Link>
              <Link to="/tests" className="btn btn-secondary btn-lg">
                <Trophy size={18} /> Free Test Series
              </Link>
              <Link to="/learn/arjun-dsa-2026/dsa-1" className="btn btn-outline btn-lg">
                <PlayCircle size={18} color="#5A4BDA" /> Free Demo
              </Link>
            </div>

            <div className="hero-trust">
              <span className="hero-trust-item">
                <CheckCircle2 size={16} color="#059669" /> Starting at ₹0
              </span>
              <span className="hero-trust-item">
                <Users size={16} color="#5A4BDA" /> 18L+ Learners
              </span>
              <span className="hero-trust-item">
                <Star size={16} fill="#F59E0B" color="#F59E0B" /> 4.9/5 Rating
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="float-chip float-chip-1">
              <div style={{ width: 34, height: 34, borderRadius: 10, background: '#ECFDF5', color: '#059669', display: 'grid', placeItems: 'center' }}>
                <Trophy size={18} />
              </div>
              <div>
                <strong style={{ display: 'block', color: '#0F172A' }}>42,000+ Offers</strong>
                <span style={{ color: '#64748B', fontSize: 11.5 }}>Google, Amazon, Atlassian</span>
              </div>
            </div>

            <div className="code-stage">
              <div className="code-stage-bar">
                <div className="window-dots">
                  <span style={{ background: '#EF4444' }} />
                  <span style={{ background: '#F59E0B' }} />
                  <span style={{ background: '#10B981' }} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#94A3B8' }}>
                  binary_search.cpp — Arjuna Live
                </span>
                <span className="badge badge-live" style={{ padding: '2px 8px', fontSize: 10 }}>
                  <span className="live-dot" /> LIVE
                </span>
              </div>

              <div className="code-stage-body">
                <div className="live-banner-row">
                  <div>
                    <strong style={{ fontSize: 14, color: '#fff', display: 'block' }}>
                      Sliding Window &amp; Binary Search Patterns
                    </strong>
                    <span style={{ fontSize: 12, color: '#C7D2FE' }}>
                      By Raghav Bansal (Ex-Google) • 4,820 watching live
                    </span>
                  </div>
                  <Link to="/learn/arjun-dsa-2026/dsa-1" className="btn btn-primary btn-sm">
                    Join
                  </Link>
                </div>

                <pre className="hero-code-block">
                  <span className="tok-cm">{'// Binary Search on Answer — O(n log M)'}</span>{'\n'}
                  <span className="tok-kw">int</span> <span className="tok-fn">minEatingSpeed</span>(vector&lt;<span className="tok-kw">int</span>&gt;&amp; piles, <span className="tok-kw">int</span> h) {'{\n'}
                  {'  '}<span className="tok-kw">int</span> lo = <span className="tok-num">1</span>, hi = *max_element(piles.begin(), piles.end());{'\n'}
                  {'  '}<span className="tok-kw">while</span> (lo &lt; hi) {'{\n'}
                  {'    '}<span className="tok-kw">int</span> mid = lo + (hi - lo) / <span className="tok-num">2</span>;{'\n'}
                  {'    '}<span className="tok-kw">if</span> (<span className="tok-fn">canFinish</span>(piles, h, mid)) hi = mid;{'\n'}
                  {'    '}<span className="tok-kw">else</span> lo = mid + <span className="tok-num">1</span>;{'\n'}
                  {'  }\n'}
                  {'  '}<span className="tok-kw">return</span> lo; <span className="tok-str">{'// Accepted • Beats 98.4%'}</span>{'\n'}
                  {'}'}
                </pre>

                <div className="stage-metrics">
                  <div className="stage-metric">
                    <strong>6 Mock</strong>
                    <span>Free Tests</span>
                  </div>
                  <div className="stage-metric">
                    <strong>15 min</strong>
                    <span>Doubt SLA</span>
                  </div>
                  <div className="stage-metric">
                    <strong>₹0–₹3.9k</strong>
                    <span>Honest Pricing</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="float-chip float-chip-2">
              <div style={{ width: 34, height: 34, borderRadius: 10, background: '#EFEDFF', color: '#5A4BDA', display: 'grid', placeItems: 'center' }}>
                <CheckCircle2 size={18} />
              </div>
              <div>
                <strong style={{ display: 'block', color: '#0F172A' }}>All-India Test Live</strong>
                <span style={{ color: '#64748B', fontSize: 11.5 }}>Instant rank, XP &amp; solutions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIRING PARTNERS STRIP */}
      <section className="partners-strip">
        <div className="container">
          <p className="partners-label">Our learners crack engineering &amp; AI roles at</p>
          <div className="partners-row">
            {HIRING_PARTNERS.map((company) => (
              <span key={company} className="partner-logo">{company}</span>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE FREE TEST SERIES SECTION ON FRONT SCREEN */}
      <section className="section section-tests-home">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">Test Series &amp; Mock Arena</span>
              <h2>Free Practice Tests &amp; All-India Mocks</h2>
              <p>Real exam interface with live countdown timer, code snippets, question palette, cutoff percentile, and detailed explanations.</p>
            </div>
            <Link to="/tests" className="btn btn-primary">
              View All {QUIZZES.length} Tests <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-test-grid">
            {featuredTests.map((quiz) => (
              <article key={quiz.id} className="home-test-card">
                <div className="home-test-top">
                  <span className="badge badge-brand">{quiz.badge}</span>
                  <span className={`badge ${quiz.difficulty === 'Easy' ? 'badge-success' : quiz.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>
                    {quiz.difficulty}
                  </span>
                </div>
                <h3>{quiz.title}</h3>
                <p>{quiz.description}</p>
                <div className="home-test-meta">
                  <span><Clock size={14} color="#5A4BDA" /> {quiz.durationMinutes} min</span>
                  <span><Trophy size={14} color="#D97706" /> {quiz.totalMarks} marks</span>
                  <span><Zap size={14} color="#059669" /> +{quiz.xpReward} XP</span>
                </div>
                <div className="home-test-foot">
                  <span className="home-test-count">{quiz.attemptedBy}</span>
                  <Link to={`/tests?start=${quiz.id}`} className="btn btn-primary btn-sm">
                    Start Test <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">Career Tracks</span>
              <h2>Choose Your Tech Goal</h2>
              <p>Structured, placement-ready learning paths curated by engineers from top product companies.</p>
            </div>
            <Link to="/batches" className="btn btn-outline">
              View All Tracks <ArrowRight size={15} />
            </Link>
          </div>

          <div className="cat-grid">
            {HOME_CATEGORIES.map((cat) => {
              const Icon = CAT_ICONS[cat.id] || Code2;
              return (
                <Link key={cat.id} to={`/batches?track=${cat.id}`} className="cat-card">
                  <div>
                    <div className="cat-top" style={{ marginBottom: 14 }}>
                      <div className="cat-icon" style={{ background: cat.bg, color: cat.accent }}>
                        <Icon size={24} />
                      </div>
                      <span className="badge badge-brand">{cat.count}</span>
                    </div>
                    <h3>{cat.title}</h3>
                    <p className="cat-sub" style={{ marginBottom: 12 }}>{cat.subtitle}</p>
                    <div className="cat-tags">
                      {cat.tags.map((t) => (
                        <span key={t} className="cat-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="cat-foot">
                    <span>Explore Track</span>
                    <ArrowRight size={15} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {PLATFORM_STATS.map((s) => (
              <div key={s.label} className="stat-tile">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
                <small>{s.sub}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BATCHES */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="section-kicker">Most Popular 2026</span>
              <h2>Trending Live &amp; Free Batches</h2>
              <p>Start with a free starter batch or lock in a complete placement track at honest student pricing.</p>
            </div>
            <Link to="/batches" className="btn btn-primary">
              Browse All {COURSES.length} Batches <ArrowRight size={15} />
            </Link>
          </div>

          <div className="batch-grid">
            {featured.map((course) => (
              <BatchCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* STAR MENTORS */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="section-kicker">Learn From The Best</span>
            <h2>Industry Mentors Who Actually Build at Scale</h2>
            <p>Ex-Google, Atlassian, Flipkart, and IIT Bombay PhD educators dedicated to crystal-clear Hinglish teaching.</p>
          </div>

          <div className="mentors-grid">
            {STAR_MENTORS.map((m) => (
              <div key={m.name} className="mentor-showcase-card">
                <div className="mentor-showcase-avatar" style={{ background: m.bg }}>
                  {m.initials}
                </div>
                <h3>{m.name}</h3>
                <div className="mentor-showcase-role">{m.role}</div>
                <p className="mentor-showcase-spec">{m.specialty}</p>
                <div className="mentor-showcase-meta">
                  <span>{m.exp}</span>
                  <span>•</span>
                  <span>{m.students}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS / PLACEMENTS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="section-kicker">Wall of Excellence</span>
            <h2>Real Offers. Real Colleges. Real Consistency.</h2>
            <p>Our learners crack top SDE, Frontend, Backend, and ML roles from both Tier-1 and Tier-3 campuses.</p>
          </div>

          <div className="results-grid">
            {TOP_RESULTS.map((r) => (
              <div key={r.name} className="result-card">
                <div className="result-avatar" style={{ background: r.color }}>
                  {r.initials}
                </div>
                <div className="result-info">
                  <strong>{r.name}</strong>
                  <div className="result-role">{r.role}</div>
                  <div className="result-meta">
                    <span className="result-pkg">{r.package}</span>
                    <span>{r.batch}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CODEWALLAH */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="section-kicker">Why CodeWallah</span>
            <h2>Built Like a Top Coach, Priced for Every Student</h2>
            <p>No fluff, no overpriced EMIs — just clean teaching, disciplined practice, and active mentorship.</p>
          </div>

          <div className="why-grid">
            {WHY_FEATURES.map((f) => {
              const Icon = WHY_ICONS[f.icon] || Code2;
              return (
                <div key={f.title} className="why-card">
                  <div className="why-icon"><Icon size={22} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="section-kicker">Student Voices</span>
            <h2>Loved by Lakhs of Coders Across India</h2>
          </div>

          <div className="test-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="test-card">
                <div style={{ display: 'flex', gap: 3 }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>
                <p className="test-quote">“{t.quote}”</p>
                <div className="test-author">
                  <div className="mentor-avatar" style={{ background: 'linear-gradient(135deg, #5A4BDA, #8B5CF6)' }}>
                    {t.initials}
                  </div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role} • {t.batch}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="badge" style={{ background: 'rgba(253,224,71,0.18)', color: '#FDE047', marginBottom: 12 }}>
                JOIN 18L+ LEARNERS FREE
              </span>
              <h2>Ready to Start Your Placement Journey Today?</h2>
              <p>Create your free student account to unlock starter coding batches, bookmark class notes, track streaks, and compete on mock test leaderboards.</p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {user ? (
                <Link to="/tests" className="btn btn-lg" style={{ background: '#FDE047', color: '#1E1B4B' }}>
                  Start Free Quiz <ArrowRight size={17} />
                </Link>
              ) : (
                <button
                  className="btn btn-lg"
                  style={{ background: '#FDE047', color: '#1E1B4B' }}
                  onClick={() => openAuthModal('signup')}
                >
                  Register Free Now <ArrowRight size={17} />
                </button>
              )}
              <Link to="/dashboard" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', border: '1px solid rgba(255,255,255,0.28)' }}>
                Open Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <span className="section-kicker">Got Questions?</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    className="faq-btn"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                        color: '#5A4BDA',
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-body">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
