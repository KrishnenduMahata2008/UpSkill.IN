import { NavLink, useLocation } from 'react-router-dom';
import { Home, BookOpen, Trophy, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function MobileBottomNav() {
  const { enrolledIds } = useApp();
  const { pathname } = useLocation();

  if (pathname.startsWith('/learn/')) return null;

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      <NavLink to="/" end className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}>
        <Home size={20} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/batches" className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}>
        <BookOpen size={20} />
        <span>Batches</span>
      </NavLink>
      <NavLink to="/tests" className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}>
        <Trophy size={20} />
        <span>Tests</span>
      </NavLink>
      <NavLink to="/dashboard" className={({ isActive }) => `mbn-item ${isActive ? 'active' : ''}`}>
        <span className="mbn-icon-wrap">
          <LayoutDashboard size={20} />
          {enrolledIds.length > 0 && <em className="mbn-badge">{enrolledIds.length}</em>}
        </span>
        <span>Learning</span>
      </NavLink>
    </nav>
  );
}
