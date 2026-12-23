import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { COURSES, TRACKS } from '../data/courses';
import BatchCard from '../components/BatchCard';

export default function BatchesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTrack = searchParams.get('track') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [track, setTrack] = useState(initialTrack);
  const [query, setQuery] = useState(initialQuery);
  const [language, setLanguage] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    setTrack(searchParams.get('track') || 'all');
    if (searchParams.get('q') !== null) {
      setQuery(searchParams.get('q') || '');
    }
  }, [searchParams]);

  const handleTrackChange = (id) => {
    setTrack(id);
    const next = new URLSearchParams(searchParams);
    if (id === 'all') next.delete('track');
    else next.set('track', id);
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => {
    setTrack('all');
    setQuery('');
    setLanguage('all');
    setPriceFilter('all');
    setSortBy('popular');
    setSearchParams({}, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = COURSES.filter((c) => {
      if (track !== 'all' && c.track !== track) return false;
      if (language !== 'all' && c.language.toLowerCase() !== language) return false;
      if (priceFilter === 'free' && c.price !== 0) return false;
      if (priceFilter === 'paid' && c.price === 0) return false;
      if (q) {
        const hay = `${c.title} ${c.subtitle} ${c.trackLabel} ${c.mentor.name} ${c.level}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-low') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return [...list].sort((a, b) => b.enrolledCount - a.enrolledCount);
  }, [track, query, language, priceFilter, sortBy]);

  return (
    <main>
      <div className="page-header">
        <div className="container">
          <span className="section-kicker">CodeWallah Course Store</span>
          <h1>Explore Coding &amp; Skill Batches</h1>
          <p>Filter by track, language, or price — every batch includes lectures, DPPs, notes, and doubt support.</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 60 }}>
        <div className="filter-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search batch, skill, or mentor..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="filter-selects">
            <select className="select-ctrl" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="all">All Languages</option>
              <option value="hinglish">Hinglish</option>
              <option value="english">English</option>
            </select>
            <select className="select-ctrl" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
              <option value="all">All Prices</option>
              <option value="free">Free Only</option>
              <option value="paid">Paid Batches</option>
            </select>
            <select className="select-ctrl" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Sort: Most Popular</option>
              <option value="rating">Sort: Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="track-pills">
          {TRACKS.map((t) => (
            <button
              key={t.id}
              className={`pill-btn ${track === t.id ? 'active' : ''}`}
              onClick={() => handleTrackChange(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, fontSize: 13.5, color: '#64748B' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <SlidersHorizontal size={14} /> Showing <strong style={{ color: '#0F172A' }}>{filtered.length}</strong> batches
          </span>
          {(track !== 'all' || query || language !== 'all' || priceFilter !== 'all') && (
            <button className="btn btn-ghost btn-sm" onClick={resetAll}>
              <RotateCcw size={14} /> Clear Filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="batch-grid">
            {filtered.map((course) => (
              <BatchCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 style={{ fontSize: 19, fontWeight: 700, color: '#0F172A', marginBottom: 6 }}>
              No matching batches found
            </h3>
            <p style={{ color: '#64748B', marginBottom: 18 }}>
              Try another keyword or clear your filters to browse all {COURSES.length} batches.
            </p>
            <button className="btn btn-primary" onClick={resetAll}>
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
