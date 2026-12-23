import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileBottomNav from './components/MobileBottomNav';
import AuthModal from './components/AuthModal';
import EnrollModal from './components/EnrollModal';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import BatchesPage from './pages/BatchesPage';
import BatchDetailPage from './pages/BatchDetailPage';
import DashboardPage from './pages/DashboardPage';
import PlayerPage from './pages/PlayerPage';
import TestSeriesPage from './pages/TestSeriesPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const isPlayerRoute = location.pathname.startsWith('/learn/');

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/batches" element={<BatchesPage />} />
        <Route path="/batch/:id" element={<BatchDetailPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/learn/:courseId/:lectureId" element={<PlayerPage />} />
        <Route path="/tests" element={<TestSeriesPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      {!isPlayerRoute && <Footer />}
      <MobileBottomNav />
      <AuthModal />
      <EnrollModal />
      <Toast />
    </>
  );
}
