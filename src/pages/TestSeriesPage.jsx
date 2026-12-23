import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Clock,
  Trophy,
  Zap,
  CheckCircle2,
  XCircle,
  Flag,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Award,
  Target,
} from 'lucide-react';
import { QUIZZES, TEST_LEADERBOARD } from '../data/quizzes';
import { useApp } from '../context/AppContext';

const KEYS = ['A', 'B', 'C', 'D'];
const TEST_TRACKS = ['All', 'DSA & CP', 'Full Stack Web', 'Data Science & AI', 'System Design'];

export default function TestSeriesPage() {
  const { recordQuizResult, showToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedTrack, setSelectedTrack] = useState('All');
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const startQuiz = useCallback((quiz) => {
    setActiveQuiz(quiz);
    setQIdx(0);
    setAnswers({});
    setMarked({});
    setSecondsLeft(quiz.durationMinutes * 60);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const startId = searchParams.get('start');
    if (startId && !activeQuiz) {
      const found = QUIZZES.find((q) => q.id === startId);
      if (found) {
        startQuiz(found);
        const next = new URLSearchParams(searchParams);
        next.delete('start');
        setSearchParams(next, { replace: true });
      }
    }
  }, [searchParams, activeQuiz, startQuiz, setSearchParams]);

  const handleSubmit = useCallback(() => {
    if (!activeQuiz || submitted) return;
    setSubmitted(true);
    let score = 0;
    activeQuiz.questions.forEach((q) => {
      if (answers[q.id] === q.answer) score += 1;
    });
    const accuracy = Math.round((score / activeQuiz.questions.length) * 100);
    const xpEarned = Math.max(30, Math.round((score / activeQuiz.questions.length) * activeQuiz.xpReward));
    recordQuizResult({
      id: Date.now(),
      quizId: activeQuiz.id,
      title: activeQuiz.title,
      score,
      total: activeQuiz.questions.length,
      accuracy,
      xpEarned,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    });
    showToast(`Quiz submitted! Scored ${score}/${activeQuiz.questions.length} (+${xpEarned} XP)`);
  }, [activeQuiz, answers, recordQuizResult, showToast, submitted]);

  useEffect(() => {
    if (!activeQuiz || submitted) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [activeQuiz, submitted, handleSubmit]);

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (!activeQuiz) {
    const visibleQuizzes = selectedTrack === 'All'
      ? QUIZZES
      : QUIZZES.filter((q) => q.track === selectedTrack);

    return (
      <main>
        <div className="page-header">
          <div className="container">
            <span className="section-kicker">Free Test Series &amp; All-India Mock Arena</span>
            <h1>Challenge Your Coding &amp; CS Core Speed</h1>
            <p>6 timed mock tests with code output snippets, question palettes, cutoff percentiles, instant solutions &amp; XP.</p>
          </div>
        </div>

        <div className="container" style={{ padding: '28px 20px 64px' }}>
          <div className="track-pills">
            {TEST_TRACKS.map((t) => (
              <button
                key={t}
                className={`pill-btn ${selectedTrack === t ? 'active' : ''}`}
                onClick={() => setSelectedTrack(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="test-hub-layout">
            <div className="quiz-grid">
              {visibleQuizzes.map((quiz) => (
                <div key={quiz.id} className="quiz-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span className="badge badge-brand">{quiz.badge}</span>
                    <span className={`badge ${quiz.difficulty === 'Easy' ? 'badge-success' : quiz.difficulty === 'Hard' ? 'badge-danger' : 'badge-warning'}`}>
                      {quiz.difficulty}
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#5A4BDA', marginBottom: 4 }}>{quiz.track}</div>
                    <h3 style={{ fontSize: 18.5, fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>{quiz.title}</h3>
                    <p style={{ fontSize: 13.5, color: '#525D6E' }}>{quiz.description}</p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12.5, color: '#475569', paddingTop: 10, borderTop: '1px solid #F1F5F9' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={14} color="#5A4BDA" /> {quiz.durationMinutes} min
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Trophy size={14} color="#D97706" /> {quiz.totalMarks} marks
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Target size={14} color="#0284C7" /> Cutoff {quiz.cutoff}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Zap size={14} color="#059669" /> +{quiz.xpReward} XP
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', gap: 10, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: '#94A3B8' }}>{quiz.attemptedBy}</span>
                    <button className="btn btn-primary btn-sm" onClick={() => startQuiz(quiz)}>
                      Start Test <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="leaderboard-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: '#FFFBEB', color: '#D97706', display: 'grid', placeItems: 'center' }}>
                  <Award size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 800, color: '#0F172A' }}>Weekly Leaderboard</h3>
                  <span style={{ fontSize: 12, color: '#64748B' }}>All-India Mock Toppers</span>
                </div>
              </div>

              <div className="lb-list">
                {TEST_LEADERBOARD.map((row) => (
                  <div key={row.rank} className="lb-row">
                    <span className={`lb-rank rank-${row.rank}`}>#{row.rank}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong style={{ display: 'block', fontSize: 13.5, color: '#0F172A' }}>{row.name}</strong>
                      <span style={{ fontSize: 11.5, color: '#64748B' }}>{row.college} • {row.tests} tests</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <strong style={{ display: 'block', fontSize: 13, color: '#059669' }}>{row.score}</strong>
                      <span style={{ fontSize: 11, color: '#94A3B8' }}>{row.xp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </main>
    );
  }

  if (submitted) {
    const score = activeQuiz.questions.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0);
    const total = activeQuiz.questions.length;
    const accuracy = Math.round((score / total) * 100);

    return (
      <main className="container" style={{ padding: '40px 20px 64px', maxWidth: 860 }}>
        <div className="quiz-summary-banner">
          <Trophy size={42} color="#FDE047" style={{ marginBottom: 10 }} />
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>
            Test Completed: {score} / {total}
          </h1>
          <p style={{ color: '#E0E7FF', fontSize: 15.5 }}>
            {activeQuiz.title} • Accuracy: <strong>{accuracy}%</strong>
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 22, flexWrap: 'wrap' }}>
            <button className="btn" style={{ background: '#FDE047', color: '#1E1B4B' }} onClick={() => startQuiz(activeQuiz)}>
              <RotateCcw size={15} /> Retry Quiz
            </button>
            <button className="btn" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff' }} onClick={() => setActiveQuiz(null)}>
              Back to All Tests
            </button>
          </div>
        </div>

        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0F172A', marginBottom: 16 }}>Detailed Solution Review</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {activeQuiz.questions.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.answer;
            return (
              <div key={q.id} className="quiz-question-card" style={{ borderLeft: `5px solid ${isCorrect ? '#10B981' : '#EF4444'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#64748B' }}>Question {idx + 1}</span>
                  <span className={`badge ${isCorrect ? 'badge-success' : 'badge-danger'}`}>
                    {isCorrect ? <><CheckCircle2 size={13} /> Correct</> : <><XCircle size={13} /> {picked === undefined ? 'Skipped' : 'Incorrect'}</>}
                  </span>
                </div>
                <h3 style={{ fontSize: 16, color: '#0F172A', marginBottom: 8 }}>{q.prompt}</h3>
                {q.code && <pre className="quiz-code">{q.code}</pre>}
                <p style={{ fontSize: 13.5, color: '#059669', fontWeight: 600, marginBottom: 6 }}>
                  Correct Answer: ({KEYS[q.answer]}) {q.options[q.answer]}
                </p>
                {picked !== undefined && !isCorrect && (
                  <p style={{ fontSize: 13.5, color: '#DC2626', marginBottom: 6 }}>
                    Your Answer: ({KEYS[picked]}) {q.options[picked]}
                  </p>
                )}
                <p style={{ fontSize: 13.5, color: '#475569', background: '#F8FAFC', padding: '10px 14px', borderRadius: 10, marginTop: 8 }}>
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </main>
    );
  }

  const question = activeQuiz.questions[qIdx];
  const answeredCount = Object.keys(answers).length;

  return (
    <main className="container" style={{ padding: '28px 20px 64px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', marginBottom: 22 }}>
        <div>
          <span className="badge badge-brand" style={{ marginBottom: 4 }}>{activeQuiz.track}</span>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0F172A' }}>{activeQuiz.title}</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: 15,
              padding: '9px 14px',
              borderRadius: 10,
              background: secondsLeft < 60 ? '#FEF2F2' : '#EFEDFF',
              color: secondsLeft < 60 ? '#DC2626' : '#4536C4',
            }}
          >
            <Clock size={16} /> {formatTime(secondsLeft)}
          </span>
          <button className="btn btn-outline btn-sm" onClick={() => setActiveQuiz(null)}>
            Exit Test
          </button>
        </div>
      </div>

      <div className="quiz-runner">
        <div className="quiz-question-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#5A4BDA' }}>
              Question {qIdx + 1} of {activeQuiz.questions.length}
            </span>
            <button
              className="btn btn-ghost btn-sm"
              style={marked[question.id] ? { background: '#FFFBEB', color: '#D97706' } : undefined}
              onClick={() => setMarked((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}
            >
              <Flag size={14} /> {marked[question.id] ? 'Marked for Review' : 'Mark for Review'}
            </button>
          </div>

          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#0F172A', lineHeight: 1.45, marginBottom: 14 }}>
            {question.prompt}
          </h2>

          {question.code && <pre className="quiz-code">{question.code}</pre>}

          <div style={{ marginTop: 18 }}>
            {question.options.map((opt, idx) => {
              const selected = answers[question.id] === idx;
              return (
                <button
                  key={opt}
                  className={`option-btn ${selected ? 'selected' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: idx }))}
                >
                  <span className="opt-key">{KEYS[idx]}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="quiz-nav-actions">
            <button
              className="btn btn-outline"
              disabled={qIdx === 0}
              onClick={() => setQIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft size={15} /> Previous
            </button>
            {qIdx < activeQuiz.questions.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setQIdx((i) => i + 1)}>
                Next Question <ArrowRight size={15} />
              </button>
            ) : (
              <button className="btn btn-success" onClick={handleSubmit}>
                Submit Test
              </button>
            )}
          </div>
        </div>

        <aside className="palette-card">
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0F172A' }}>Question Palette</h3>
          <p style={{ fontSize: 12.5, color: '#64748B', marginTop: 2 }}>
            {answeredCount} of {activeQuiz.questions.length} answered
          </p>

          <div className="palette-grid">
            {activeQuiz.questions.map((q, idx) => {
              const cls = [
                'pal-btn',
                idx === qIdx ? 'current' : '',
                marked[q.id] ? 'review' : answers[q.id] !== undefined ? 'answered' : '',
              ].join(' ');
              return (
                <button key={q.id} className={cls} onClick={() => setQIdx(idx)}>
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: '#64748B', marginBottom: 16 }}>
            <span>Green = Answered</span>
            <span>Amber = Marked for review</span>
            <span>White = Not visited / skipped</span>
          </div>

          <button className="btn btn-primary btn-block" onClick={handleSubmit}>
            Submit &amp; See Solutions
          </button>
        </aside>
      </div>
    </main>
  );
}
