import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Flame,
  Zap,
  PlayCircle,
  FileText,
  Trophy,
  ArrowRight,
  Bookmark,
  Sparkles,
} from 'lucide-react';
import { COURSES, getAllLectures } from '../data/courses';
import { useApp } from '../context/AppContext';

export default function DashboardPage() {
  const {
    user,
    enrolledIds,
    completedLectures,
    savedNotes,
    quizResults,
    streakDays,
    xpPoints,
    openAuthModal,
    toggleSaveNote,
  } = useApp();
  const [tab, setTab] = useState('batches');

  const enrolledCourses = COURSES.filter((c) => enrolledIds.includes(c.id));

  const bookmarkedItems = COURSES.flatMap((course) =>
    getAllLectures(course)
      .filter((lec) => savedNotes.includes(lec.id))
      .map((lec) => ({ course, lecture: lec }))
  );

  return (
    <main>
      <section className="dash-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#E0E7FF', marginBottom: 8 }}>
                STUDENT LEARNING HUB
              </span>
              <h1 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 800 }}>
                {user ? `Welcome back, ${user.name}` : 'Your Coding Dashboard'}
              </h1>
              <p style={{ color: '#C7D2FE', fontSize: 14.5, marginTop: 4 }}>
                {user
                  ? `${user.goal} • Track lectures, DPPs, bookmarked notes & quiz scores`
                  : 'You are viewing your guest workspace. Sign in anytime to personalize your profile.'}
              </p>
            </div>
            {!user && (
              <button
                className="btn btn-lg"
                style={{ background: '#FDE047', color: '#1E1B4B' }}
                onClick={() => openAuthModal('login')}
              >
                <Sparkles size={17} /> Sign In / Save Profile
              </button>
            )}
          </div>

          <div className="dash-kpis">
            <div className="kpi-card">
              <div className="kpi-icon"><BookOpen size={20} /></div>
              <div>
                <strong>{enrolledCourses.length}</strong>
                <span>Enrolled Batches</span>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon"><CheckCircle2 size={20} /></div>
              <div>
                <strong>{completedLectures.length}</strong>
                <span>Lectures Completed</span>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon"><Flame size={20} /></div>
              <div>
                <strong>{streakDays} Days</strong>
                <span>Active Streak</span>
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-icon"><Zap size={20} /></div>
              <div>
                <strong>{xpPoints} XP</strong>
                <span>Leaderboard Points</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: 60 }}>
        <div className="tabs-bar">
          <button className={`tab-btn ${tab === 'batches' ? 'active' : ''}`} onClick={() => setTab('batches')}>
            My Batches ({enrolledCourses.length})
          </button>
          <button className={`tab-btn ${tab === 'notes' ? 'active' : ''}`} onClick={() => setTab('notes')}>
            Saved Notes &amp; DPPs ({bookmarkedItems.length})
          </button>
          <button className={`tab-btn ${tab === 'quizzes' ? 'active' : ''}`} onClick={() => setTab('quizzes')}>
            Quiz History ({quizResults.length})
          </button>
        </div>

        {tab === 'batches' && (
          <div>
            {enrolledCourses.length > 0 ? (
              <div className="enrolled-grid">
                {enrolledCourses.map((course) => {
                  const lectures = getAllLectures(course);
                  const doneCount = lectures.filter((l) => completedLectures.includes(l.id)).length;
                  const pct = lectures.length ? Math.round((doneCount / lectures.length) * 100) : 0;
                  const nextLec = lectures.find((l) => !completedLectures.includes(l.id)) || lectures[0];

                  return (
                    <div key={course.id} className="enrolled-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                        <div>
                          <span className="badge badge-brand" style={{ marginBottom: 8 }}>
                            {course.trackLabel}
                          </span>
                          <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0F172A' }}>{course.title}</h3>
                          <p style={{ fontSize: 13, color: '#64748B', marginTop: 2 }}>
                            By {course.mentor.name} • {course.validity}
                          </p>
                        </div>
                        <span style={{ fontSize: 18, fontWeight: 800, color: '#5A4BDA' }}>{pct}%</span>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: '#64748B', marginBottom: 6 }}>
                          <span>{doneCount} of {lectures.length} sample lectures completed</span>
                          <span>{pct === 100 ? 'Completed!' : 'In Progress'}</span>
                        </div>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto' }}>
                        <Link
                          to={`/learn/${course.id}/${nextLec.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          <PlayCircle size={15} /> {doneCount === 0 ? 'Start First Lecture' : 'Resume Lecture'}
                        </Link>
                        <Link to={`/batch/${course.id}`} className="btn btn-outline btn-sm">
                          Batch Details
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <h3>You haven’t enrolled in any batch yet</h3>
                <p style={{ color: '#64748B', margin: '8px 0 18px' }}>
                  Start with a free coding track or explore live placement batches.
                </p>
                <Link to="/batches" className="btn btn-primary">Explore Batches</Link>
              </div>
            )}

            <div style={{ marginTop: 28, background: '#F8F7FF', border: '1px solid #DDD6FE', borderRadius: 16, padding: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: '#0F172A' }}>Want to level up faster?</h4>
                <p style={{ fontSize: 13.5, color: '#525D6E' }}>Browse DSA, Full Stack Web, AI/ML, and System Design batches — coupons CODE500 &amp; WELCOME20 active.</p>
              </div>
              <Link to="/batches" className="btn btn-secondary">
                Browse More Batches <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}

        {tab === 'notes' && (
          <div>
            {bookmarkedItems.length > 0 ? (
              <div className="dash-table-card">
                {bookmarkedItems.map(({ course, lecture }) => (
                  <div key={lecture.id} className="dash-row">
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, maxWidth: 680 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: '#EFEDFF', color: '#5A4BDA', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                        <FileText size={18} />
                      </div>
                      <div>
                        <strong style={{ fontSize: 14.5, color: '#0F172A', display: 'block' }}>{lecture.title}</strong>
                        <span style={{ fontSize: 12.5, color: '#64748B' }}>
                          {course.title} • {lecture.dppTitle}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/learn/${course.id}/${lecture.id}`} className="btn btn-secondary btn-sm">
                        Open Notes
                      </Link>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => toggleSaveNote(lecture.id)}
                        title="Remove bookmark"
                      >
                        <Bookmark size={14} fill="#5A4BDA" color="#5A4BDA" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No saved notes yet</h3>
                <p style={{ color: '#64748B', margin: '8px 0 18px' }}>
                  Click “Bookmark Notes” inside any lecture player to pin sheets &amp; DPPs here.
                </p>
                <Link to="/learn/foundation-python-free/py-1" className="btn btn-primary">
                  Open Sample Lecture
                </Link>
              </div>
            )}
          </div>
        )}

        {tab === 'quizzes' && (
          <div>
            {quizResults.length > 0 ? (
              <div className="dash-table-card">
                {quizResults.map((res) => (
                  <div key={res.id} className="dash-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: '#ECFDF5', color: '#059669', display: 'grid', placeItems: 'center' }}>
                        <Trophy size={18} />
                      </div>
                      <div>
                        <strong style={{ fontSize: 14.5, color: '#0F172A', display: 'block' }}>{res.title}</strong>
                        <span style={{ fontSize: 12.5, color: '#64748B' }}>
                          {res.date} • Accuracy: {res.accuracy}% • +{res.xpEarned} XP
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className={`badge ${res.accuracy >= 75 ? 'badge-success' : 'badge-warning'}`}>
                        {res.score} / {res.total}
                      </span>
                      <Link to="/tests" className="btn btn-outline btn-sm">Retake</Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No quizzes attempted yet</h3>
                <p style={{ color: '#64748B', margin: '8px 0 18px' }}>
                  Test your DSA, React, Python, and System Design fundamentals for free!
                </p>
                <Link to="/tests" className="btn btn-primary">Open Test Series</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
