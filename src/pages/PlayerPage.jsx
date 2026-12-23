import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  Pause,
  SkipForward,
  CheckCircle2,
  Bookmark,
  Download,
  FileText,
  MessageSquare,
  Subtitles,
  Send,
  Lock,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { getCourseById, getAllLectures } from '../data/courses';
import { useApp } from '../context/AppContext';

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function PlayerPage() {
  const { courseId, lectureId } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(courseId);
  const {
    enrolledIds,
    completedLectures,
    savedNotes,
    customDoubts,
    toggleLectureComplete,
    toggleSaveNote,
    addDoubt,
    openEnrollModal,
    showToast,
  } = useApp();

  const [playing, setPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(74);
  const totalSec = 420; // Simulated 7-min interactive walkthrough timeline
  const [speedIdx, setSpeedIdx] = useState(1);
  const [captions, setCaptions] = useState(true);
  const [panelTab, setPanelTab] = useState('notes');
  const [doubtInput, setDoubtInput] = useState('');

  useEffect(() => {
    setPlaying(false);
    setProgressSec(0);
  }, [lectureId]);

  useEffect(() => {
    if (!playing) return;
    const step = SPEEDS[speedIdx];
    const id = setInterval(() => {
      setProgressSec((prev) => {
        if (prev + step >= totalSec) {
          setPlaying(false);
          return totalSec;
        }
        return prev + step;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, speedIdx]);

  if (!course) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Course not found</h2>
        <Link to="/batches" className="btn btn-primary" style={{ marginTop: 12 }}>Back to Batches</Link>
      </div>
    );
  }

  const allLectures = getAllLectures(course);
  const currentIdx = Math.max(0, allLectures.findIndex((l) => l.id === lectureId));
  const lecture = allLectures[currentIdx];
  const nextLecture = allLectures[currentIdx + 1];
  const isEnrolled = enrolledIds.includes(course.id);
  const unlocked = isEnrolled || lecture.freePreview;
  const isDone = completedLectures.includes(lecture.id);
  const isBookmarked = savedNotes.includes(lecture.id);
  const allDoubts = [...(customDoubts[lecture.id] || []), ...(lecture.doubts || [])];

  const handleDoubtSubmit = (e) => {
    e.preventDefault();
    if (!doubtInput.trim()) return;
    addDoubt(lecture.id, doubtInput.trim(), lecture.videoUrl ? 'Video' : formatClock(progressSec));
    setDoubtInput('');
  };

  const handleDownload = (label) => {
    const content = `CodeWallah Study Material\nBatch: ${course.title}\nLecture: ${lecture.title}\n\nSummary:\n${lecture.notesSummary}\n\nCode Sample:\n${lecture.codeSample}\n\nDPP:\n${lecture.dppTitle} (${lecture.dppQuestions} Problems)\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lecture.id}-${label.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`${label} downloaded!`);
  };

  return (
    <div className="player-shell">
      <div className="player-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link
            to="/dashboard"
            className="ctrl-btn"
            style={{ background: '#1E293B' }}
          >
            <ArrowLeft size={15} /> Dashboard
          </Link>
          <div>
            <div style={{ fontSize: 11.5, color: '#94A3B8' }}>{course.title}</div>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: '#fff' }}>{lecture.title}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${isDone ? 'btn-success' : 'btn-outline'}`}
            style={!isDone ? { background: 'transparent', color: '#E2E8F0', borderColor: '#475569' } : undefined}
            onClick={() => {
              toggleLectureComplete(lecture.id);
              showToast(isDone ? 'Marked as incomplete' : 'Lecture completed! +30 XP');
            }}
          >
            <CheckCircle2 size={15} /> {isDone ? 'Completed' : 'Mark Complete'}
          </button>
          {nextLecture && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate(`/learn/${course.id}/${nextLecture.id}`)}
            >
              Next Lecture <SkipForward size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="player-layout">
        <div className="player-main">
          {unlocked ? (
            lecture.videoUrl ? (
              <div className="video-stage">
                <div className="video-embed-frame">
                  <iframe
                    src={lecture.videoUrl}
                    title={lecture.title}
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="video-embed-bar">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span className="badge" style={{ background: 'rgba(16,185,129,0.2)', color: '#6EE7B7' }}>
                      FREE HD VIDEO
                    </span>
                    <span style={{ fontSize: 12.5, color: '#CBD5E1' }}>
                      {course.mentor.name} • {course.language}
                    </span>
                  </div>
                  {lecture.externalVideoUrl && (
                    <a
                      href={lecture.externalVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ctrl-btn active"
                    >
                      <ExternalLink size={14} /> Open in Google Drive
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="video-stage">
                <div className="video-screen">
                  <div className="video-overlay-top">
                    <span className="badge" style={{ background: 'rgba(90,75,218,0.85)', color: '#fff' }}>
                      {course.mentor.name} • HD 1080p
                    </span>
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: playing ? '#34D399' : '#94A3B8' }}>
                      {playing ? `● PLAYING (${SPEEDS[speedIdx]}x)` : '❚❚ PAUSED (INTERACTIVE DEMO)'}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: 12, color: '#A5B4FC', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
                      // Live Coding Whiteboard — {lecture.title}
                    </div>
                    <pre className="video-code-canvas">{lecture.codeSample}</pre>
                  </div>

                  {captions ? (
                    <div className="video-captions">
                      {playing
                        ? `“Dekho yahan core invariant ye hai ki har step mein search space ya time complexity ko shrink karein — ${lecture.dppQuestions} practice questions DPP mein milenge!”`
                        : 'Click Play below to start the interactive Hinglish lecture simulation.'}
                    </div>
                  ) : (
                    <div />
                  )}
                </div>

                <div className="video-controls">
                  <input
                    type="range"
                    className="scrubber"
                    min={0}
                    max={totalSec}
                    value={progressSec}
                    onChange={(e) => setProgressSec(Number(e.target.value))}
                  />
                  <div className="ctrl-row">
                    <div className="ctrl-group">
                      <button
                        className="ctrl-btn active"
                        onClick={() => setPlaying((p) => !p)}
                      >
                        {playing ? <Pause size={15} /> : <Play size={15} />}
                        {playing ? 'Pause' : 'Play'}
                      </button>
                      <span style={{ fontSize: 12.5, fontFamily: 'var(--font-mono)', color: '#CBD5E1', marginLeft: 4 }}>
                        {formatClock(progressSec)} / {formatClock(totalSec)}
                      </span>
                    </div>

                    <div className="ctrl-group">
                      <button
                        className={`ctrl-btn ${captions ? 'active' : ''}`}
                        onClick={() => setCaptions((c) => !c)}
                        title="Toggle Hinglish captions"
                      >
                        <Subtitles size={14} /> CC
                      </button>
                      <button
                        className="ctrl-btn"
                        onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
                        title="Playback speed"
                      >
                        {SPEEDS[speedIdx]}x
                      </button>
                      <span className="ctrl-btn" style={{ cursor: 'default', color: '#94A3B8' }}>
                        1080p
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          ) : (
            <div style={{ background: '#0F172A', border: '1px solid #334155', borderRadius: 18, padding: '64px 24px', textAlign: 'center' }}>
              <Lock size={40} color="#818CF8" style={{ marginBottom: 14 }} />
              <h2 style={{ fontSize: 22, color: '#fff', marginBottom: 8 }}>This lecture is part of the full batch</h2>
              <p style={{ color: '#94A3B8', maxWidth: 460, margin: '0 auto 20px' }}>
                Enroll in <strong>{course.title}</strong> to unlock every lecture, DPP, PDF note, and live TA doubt support.
              </p>
              <button className="btn btn-primary btn-lg" onClick={() => openEnrollModal(course)}>
                Unlock Full Batch ({course.price === 0 ? 'FREE' : `₹${course.price.toLocaleString('en-IN')}`})
              </button>
            </div>
          )}

          {/* Notes / DPP / Doubts panel */}
          <div className="player-panel">
            <div className="player-tabs">
              <button className={`player-tab ${panelTab === 'notes' ? 'active' : ''}`} onClick={() => setPanelTab('notes')}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <FileText size={14} /> Lecture Notes
                </span>
              </button>
              <button className={`player-tab ${panelTab === 'dpp' ? 'active' : ''}`} onClick={() => setPanelTab('dpp')}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={14} /> DPP Sheet ({lecture.dppQuestions} Qs)
                </span>
              </button>
              <button className={`player-tab ${panelTab === 'doubts' ? 'active' : ''}`} onClick={() => setPanelTab('doubts')}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MessageSquare size={14} /> Doubts ({allDoubts.length})
                </span>
              </button>
            </div>

            {panelTab === 'notes' && (
              <div>
                <p style={{ color: '#CBD5E1', fontSize: 14.5, lineHeight: 1.7, marginBottom: 16 }}>
                  {lecture.notesSummary}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary btn-sm" onClick={() => handleDownload('Notes')}>
                    <Download size={14} /> Download Class Notes
                  </button>
                  <button
                    className="btn btn-sm"
                    style={{ background: isBookmarked ? '#312E81' : '#1E293B', color: '#E2E8F0', border: '1px solid #475569' }}
                    onClick={() => toggleSaveNote(lecture.id)}
                  >
                    <Bookmark size={14} fill={isBookmarked ? '#A5B4FC' : 'none'} />
                    {isBookmarked ? 'Saved to Dashboard' : 'Bookmark Notes'}
                  </button>
                </div>
              </div>
            )}

            {panelTab === 'dpp' && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
                <div>
                  <h4 style={{ fontSize: 16, color: '#fff', marginBottom: 4 }}>{lecture.dppTitle}</h4>
                  <p style={{ fontSize: 13.5, color: '#94A3B8' }}>
                    {lecture.dppQuestions} curated practice problems with hints, edge cases &amp; video walkthrough links.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => handleDownload('DPP')}>
                    <Download size={14} /> Download DPP
                  </button>
                  <Link to="/tests" className="btn btn-secondary btn-sm">
                    Practice Quiz
                  </Link>
                </div>
              </div>
            )}

            {panelTab === 'doubts' && (
              <div>
                <form className="doubt-form" onSubmit={handleDoubtSubmit}>
                  <input
                    type="text"
                    placeholder={lecture.videoUrl ? 'Ask a doubt about this lecture...' : `Ask a doubt at ${formatClock(progressSec)}...`}
                    value={doubtInput}
                    onChange={(e) => setDoubtInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Send size={14} /> Post Doubt
                  </button>
                </form>

                {allDoubts.length > 0 ? (
                  allDoubts.map((d, i) => (
                    <div key={d.id || i} className="doubt-item">
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8', marginBottom: 5 }}>
                        <strong style={{ color: '#E2E8F0' }}>{d.user}</strong>
                        <span style={{ fontFamily: 'var(--font-mono)', color: '#818CF8' }}>@ {d.time}</span>
                      </div>
                      <p style={{ fontSize: 13.5, color: '#E2E8F0' }}>{d.text}</p>
                      <div className="doubt-reply">{d.reply}</div>
                    </div>
                  ))
                ) : (
                  <p style={{ color: '#94A3B8', fontSize: 13.5 }}>
                    No doubts posted yet on this lecture. Be the first to ask!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Playlist sidebar */}
        <aside className="player-sidebar">
          <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid #1E293B' }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Batch Playlist</h3>
            <p style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>
              {allLectures.filter((l) => completedLectures.includes(l.id)).length} / {allLectures.length} lectures completed
            </p>
          </div>

          {course.modules.map((mod) => (
            <div key={mod.title}>
              <div className="sidebar-module-head">{mod.title}</div>
              {mod.lectures.map((lec) => {
                const active = lec.id === lecture.id;
                const done = completedLectures.includes(lec.id);
                const canPlay = isEnrolled || lec.freePreview;
                return (
                  <button
                    key={lec.id}
                    className={`sidebar-lecture ${active ? 'active' : ''}`}
                    onClick={() => navigate(`/learn/${course.id}/${lec.id}`)}
                  >
                    <div style={{ marginTop: 2, flexShrink: 0 }}>
                      {done ? (
                        <CheckCircle2 size={16} color="#34D399" />
                      ) : canPlay ? (
                        <Play size={15} color={active ? '#A5B4FC' : '#64748B'} />
                      ) : (
                        <Lock size={14} color="#64748B" />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: active ? 700 : 500, lineHeight: 1.35 }}>
                        {lec.title}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 3 }}>
                        {lec.duration} {lec.freePreview && !isEnrolled ? '• Free Preview' : ''}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
