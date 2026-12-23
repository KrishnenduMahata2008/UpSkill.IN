import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X, LogOut, LayoutDashboard, Flame, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COURSES } from '../data/courses';

export default function Navbar() {
  const { user, enrolledIds, streakDays, openAuthModal, logout } = useApp();
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchWrapRef = useRef(null);
  const mobileSearchWrapRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      const inDesktop = searchWrapRef.current?.contains(e.target);
      const inMobile = mobileSearchWrapRef.current?.contains(e.target);
      if (!inDesktop && !inMobile) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COURSES.slice(0, 4);
    return COURSES.filter((c) => {
      const hay = `${c.title} ${c.subtitle} ${c.trackLabel} ${c.mentor.name} ${c.level}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [search]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/batches?q=${encodeURIComponent(q)}` : '/batches');
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const handlePickCourse = (courseId) => {
    navigate(`/batch/${courseId}`);
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const renderDropdown = () => {
    if (!searchOpen) return null;
    const q = search.trim();
    return (
      <div className="search-dropdown" role="listbox" aria-label="Course search suggestions">
        <div className="sd-header">
          <span>
            {q ? `Matching courses for "${q}"` : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={13} color="#5A4BDA" /> Popular Courses
              </span>
            )}
          </span>
          {q && (
            <button type="button" className="sd-clear" onClick={() => setSearch('')}>
              Clear
            </button>
          )}
        </div>

        {suggestions.length > 0 ? (
          <>
            <div className="sd-list">
              {suggestions.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  className="sd-item"
                  onClick={() => handlePickCourse(course.id)}
                >
                  <div
                    className="sd-dot"
                    style={{ background: course.theme.gradient }}
                    aria-hidden="true"
                  />
                  <div className="sd-info">
                    <strong>{course.title}</strong>
                    <span>
                      {course.trackLabel} • {course.mentor.name}
                    </span>
                  </div>
                  <span className={`sd-price ${course.price === 0 ? 'free' : ''}`}>
                    {course.price === 0 ? 'FREE' : `₹${course.price.toLocaleString('en-IN')}`}
                  </span>
                </button>
              ))}
            </div>
            <button type="button" className="sd-footer" onClick={handleSearch}>
              {q ? `View all results for "${q}"` : 'Browse all courses'} <ArrowRight size={14} />
            </button>
          </>
        ) : (
          <div className="sd-empty">
            No course found for &ldquo;{q}&rdquo;. Try <strong>Excel</strong>, <strong>DSA</strong>, <strong>React</strong>, or <strong>Python</strong>.
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="top-strip">
        New Year Coding Carnival is LIVE — Use code{' '}
        <span className="top-strip-code">CODE500</span> for ₹500 OFF or{' '}
        <span className="top-strip-code">WELCOME20</span> for 20% OFF on any batch!{' '}
        <strong>3 FREE Courses (Excel, Python &amp; Flutter)</strong>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">&lt;CW/&gt;</span>
            <span>
              Code<em>Wallah</em>
            </span>
          </Link>

          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/batches" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              All Batches
            </NavLink>
            <NavLink to="/tests" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              Test Series
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              My Learning ({enrolledIds.length})
            </NavLink>
          </nav>

          {/* Desktop Always-Visible Course Search */}
          <div className="nav-search" ref={searchWrapRef}>
            <form onSubmit={handleSearch} className="nav-search-form">
              <Search size={16} className="nav-search-icon" />
              <input
                type="text"
                placeholder="Search Excel, DSA, React, AI..."
                value={search}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSearchOpen(true);
                }}
                aria-label="Search courses"
              />
              {search && (
                <button
                  type="button"
                  className="nav-search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
              <button type="submit" className="nav-search-submit">
                Search
              </button>
            </form>
            {renderDropdown()}
          </div>

          <div className="nav-actions">
            {user ? (
              <>
                <span
                  className="hide-mobile"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#D97706',
                    background: '#FFFBEB',
                    padding: '6px 10px',
                    borderRadius: 999,
                    border: '1px solid #FDE68A',
                  }}
                  title="Learning Streak"
                >
                  <Flame size={14} /> {streakDays}d
                </span>
                <Link to="/dashboard" className="user-pill hide-mobile">
                  <span className="user-avatar">
                    {user.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
                <button
                  className="btn btn-ghost btn-sm hide-mobile"
                  onClick={logout}
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-outline btn-sm mobile-login-btn"
                  onClick={() => openAuthModal('login')}
                >
                  Login
                </button>
                <button
                  className="btn btn-primary btn-sm hide-mobile"
                  onClick={() => openAuthModal('signup')}
                >
                  Register Free
                </button>
              </>
            )}

            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Dedicated Always-Visible Top Course Search Strip for Tablets & Phones (<= 1080px) */}
        <div className="mobile-top-search" ref={mobileSearchWrapRef}>
          <div className="container">
            <form onSubmit={handleSearch} className="nav-search-form">
              <Search size={16} className="nav-search-icon" />
              <input
                type="text"
                placeholder="Search any course (Excel, DSA, React, Python)..."
                value={search}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSearchOpen(true);
                }}
                aria-label="Search courses"
              />
              {search && (
                <button
                  type="button"
                  className="nav-search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
              <button type="submit" className="nav-search-submit">
                Search
              </button>
            </form>
            {renderDropdown()}
          </div>
        </div>

        <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="nav-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/batches" className="nav-link" onClick={() => setMenuOpen(false)}>All Batches</NavLink>
          <NavLink to="/tests" className="nav-link" onClick={() => setMenuOpen(false)}>Test Series &amp; Quizzes</NavLink>
          <NavLink to="/dashboard" className="nav-link" onClick={() => setMenuOpen(false)}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <LayoutDashboard size={15} /> Student Dashboard ({enrolledIds.length})
            </span>
          </NavLink>
          <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
            {user ? (
              <button className="btn btn-outline btn-block" onClick={() => { logout(); setMenuOpen(false); }}>
                Logout ({user.name})
              </button>
            ) : (
              <>
                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => { openAuthModal('login'); setMenuOpen(false); }}>
                  Login
                </button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { openAuthModal('signup'); setMenuOpen(false); }}>
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
