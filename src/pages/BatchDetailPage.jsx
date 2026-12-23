import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  Users,
  Calendar,
  Globe,
  Clock,
  CheckCircle2,
  PlayCircle,
  Lock,
  ChevronDown,
  ArrowLeft,
  FileText,
  Award,
  MessageSquare,
} from 'lucide-react';
import { getCourseById } from '../data/courses';
import { useApp } from '../context/AppContext';

export default function BatchDetailPage() {
  const { id } = useParams();
  const course = getCourseById(id);
  const { enrolledIds, completedLectures, openEnrollModal } = useApp();
  const [openModules, setOpenModules] = useState({ 0: true, 1: true });
  const navigate = useNavigate();

  if (!course) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Batch not found</h2>
        <Link to="/batches" className="btn btn-primary">Back to All Batches</Link>
      </div>
    );
  }

  const isEnrolled = enrolledIds.includes(course.id);
  const firstLectureId = course.modules[0]?.lectures[0]?.id;
  const discount = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  const toggleModule = (idx) => {
    setOpenModules((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <main>
      <section className="detail-hero">
        <div className="container">
          <Link
            to="/batches"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#C7D2FE', fontSize: 13.5, fontWeight: 600, marginBottom: 18 }}
          >
            <ArrowLeft size={15} /> Back to All Batches
          </Link>

          <div className="detail-grid">
            <div>
              <div className="detail-badges">
                <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }}>
                  {course.trackLabel}
                </span>
                <span className="badge" style={{ background: course.price === 0 ? '#FDE047' : '#818CF8', color: course.price === 0 ? '#1E1B4B' : '#fff' }}>
                  {course.badge}
                </span>
                {course.isLive && (
                  <span className="badge badge-live">
                    <span className="live-dot" /> LIVE CLASSES
                  </span>
                )}
              </div>

              <h1>{course.title}</h1>
              <p className="sub">{course.subtitle}</p>

              <div className="detail-meta-bar">
                <span>
                  <Star size={15} fill="#FBBF24" color="#FBBF24" />{' '}
                  <strong>{course.rating}</strong> ({course.reviewsCount.toLocaleString('en-IN')} reviews)
                </span>
                <span>
                  <Users size={15} color="#A5B4FC" /> {course.enrolledCount.toLocaleString('en-IN')}+ enrolled
                </span>
                <span>
                  <Globe size={15} color="#A5B4FC" /> {course.language}
                </span>
                <span>
                  <Calendar size={15} color="#A5B4FC" /> Starts {course.startDate}
                </span>
                <span>
                  <Clock size={15} color="#A5B4FC" /> {course.duration}
                </span>
              </div>
            </div>

            <div className="sticky-enroll-card">
              <div style={{ background: course.theme.gradient, padding: 20, color: '#fff' }}>
                <span style={{ fontSize: 11.5, fontFamily: 'var(--font-mono)', opacity: 0.85 }}>
                  LIVE PREVIEW • {course.theme.codeTag}
                </span>
                <pre style={{ fontSize: 11.5, marginTop: 10, background: 'rgba(2,6,23,0.45)', padding: 12, borderRadius: 10, overflowX: 'auto' }}>
                  {course.theme.snippet}
                </pre>
              </div>
              <div className="enroll-card-body">
                <div className="price-row">
                  <div>
                    {course.price === 0 ? (
                      <span className="price-main free-text" style={{ fontSize: 28 }}>FREE</span>
                    ) : (
                      <span className="price-main" style={{ fontSize: 28 }}>₹{course.price.toLocaleString('en-IN')}</span>
                    )}
                    <span className="price-mrp">₹{course.originalPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <span className="price-off">{course.price === 0 ? '100% OFF' : `${discount}% OFF`}</span>
                </div>

                {isEnrolled ? (
                  <button
                    className="btn btn-success btn-block btn-lg"
                    onClick={() => navigate(`/learn/${course.id}/${firstLectureId}`)}
                  >
                    <PlayCircle size={18} /> Continue Learning
                  </button>
                ) : (
                  <button
                    className="btn btn-primary btn-block btn-lg"
                    onClick={() => openEnrollModal(course)}
                  >
                    {course.price === 0 ? 'Enroll Free Now' : 'Enroll Now'}
                  </button>
                )}

                <button
                  className="btn btn-outline btn-block btn-sm"
                  style={{ marginTop: 10 }}
                  onClick={() => navigate(`/learn/${course.id}/${firstLectureId}`)}
                >
                  Watch Free Preview Lecture
                </button>

                <ul className="enroll-includes">
                  <li><CheckCircle2 size={15} color="#059669" /> {course.lecturesCount} HD Lectures (Live + Replay)</li>
                  <li><FileText size={15} color="#5A4BDA" /> {course.dppsCount} DPPs &amp; PDF Notes</li>
                  <li><MessageSquare size={15} color="#5A4BDA" /> Timestamped TA Doubt Engine</li>
                  <li><Award size={15} color="#D97706" /> Verified Completion Certificate</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div style={{ maxWidth: 780 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', marginBottom: 16 }}>
              What You’ll Master in This Batch
            </h2>
            <div style={{ background: '#F8F7FF', border: '1px solid #E4E0FF', borderRadius: 16, padding: 22, marginBottom: 38 }}>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
                {course.highlights.map((h) => (
                  <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: '#1E293B' }}>
                    <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', marginBottom: 16 }}>
              Curriculum &amp; Sample Lectures
            </h2>
            {course.modules.map((mod, idx) => {
              const isOpen = !!openModules[idx];
              return (
                <div key={mod.title} className="curriculum-card">
                  <button className="curriculum-head" onClick={() => toggleModule(idx)}>
                    <span>{mod.title}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#64748B' }}>
                      {mod.lectures.length} lessons
                      <ChevronDown
                        size={17}
                        style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div>
                      {mod.lectures.map((lec) => {
                        const unlocked = isEnrolled || lec.freePreview;
                        const done = completedLectures.includes(lec.id);
                        return (
                          <div key={lec.id} className="lecture-row">
                            <div className="lecture-row-left">
                              {done ? (
                                <CheckCircle2 size={18} color="#059669" />
                              ) : unlocked ? (
                                <PlayCircle size={18} color="#5A4BDA" />
                              ) : (
                                <Lock size={16} color="#94A3B8" />
                              )}
                              <div>
                                <div style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>
                                  {lec.title}
                                </div>
                                <div style={{ fontSize: 12, color: '#64748B' }}>
                                  {lec.duration} • {lec.dppTitle}
                                </div>
                              </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              {lec.freePreview && !isEnrolled && (
                                <span className="badge badge-success">Free Preview</span>
                              )}
                              {unlocked ? (
                                <Link to={`/learn/${course.id}/${lec.id}`} className="btn btn-secondary btn-sm">
                                  Watch
                                </Link>
                              ) : (
                                <button className="btn btn-outline btn-sm" onClick={() => openEnrollModal(course)}>
                                  Unlock
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A', margin: '38px 0 16px' }}>
              Meet Your Lead Faculty
            </h2>
            <div className="faculty-card">
              <div
                className="mentor-avatar faculty-avatar"
                style={{ background: course.mentor.avatarBg }}
              >
                {course.mentor.initials}
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>{course.mentor.name}</h3>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#5A4BDA' }}>{course.mentor.role}</p>
                <p style={{ fontSize: 13.5, color: '#64748B', marginTop: 4 }}>
                  {course.mentor.experience} • Known for visual dry-runs, real industry debugging, and intuitive Hinglish explanations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
