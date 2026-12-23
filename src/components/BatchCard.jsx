import { Link, useNavigate } from 'react-router-dom';
import { Star, PlayCircle, Calendar, BookOpen, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BatchCard({ course }) {
  const { enrolledIds, openEnrollModal } = useApp();
  const navigate = useNavigate();
  const isEnrolled = enrolledIds.includes(course.id);
  const firstLectureId = course.modules[0]?.lectures[0]?.id;
  const discount = course.originalPrice > 0
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;

  return (
    <article className="batch-card">
      <div className="batch-banner" style={{ background: course.theme.gradient }}>
        <div className="batch-banner-top">
          <span className={`batch-pill ${course.price === 0 ? 'free' : ''}`}>
            {course.badge}
          </span>
          {course.isLive ? (
            <span className="batch-pill" style={{ background: 'rgba(239,68,68,0.9)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <span className="live-dot" style={{ background: '#fff' }} /> LIVE
            </span>
          ) : (
            <span className="batch-pill">{course.theme.codeTag}</span>
          )}
        </div>

        <pre className="batch-code-preview">{course.theme.snippet}</pre>
      </div>

      <div className="batch-body">
        <div className="batch-meta-row">
          <span
            className="batch-track-chip"
            style={{ background: course.theme.chipBg, color: course.theme.chipText }}
          >
            {course.trackLabel} • {course.language}
          </span>
          <span className="batch-rating">
            <Star size={13} fill="#F59E0B" color="#F59E0B" /> {course.rating}
          </span>
        </div>

        <Link to={`/batch/${course.id}`}>
          <h3 className="batch-title">{course.title}</h3>
        </Link>
        <p className="batch-sub">{course.subtitle}</p>

        <div className="batch-mentor">
          <div className="mentor-avatar" style={{ background: course.mentor.avatarBg }}>
            {course.mentor.initials}
          </div>
          <div>
            <strong>{course.mentor.name}</strong>
            <span>{course.mentor.role}</span>
          </div>
        </div>

        <div className="batch-specs">
          <span><Calendar size={13} /> {course.startDate}</span>
          <span><BookOpen size={13} /> {course.lecturesCount} lectures</span>
          <span><PlayCircle size={13} /> {course.dppsCount} DPPs</span>
        </div>

        <div className="batch-footer">
          <div className="price-row">
            <div>
              {course.price === 0 ? (
                <span className="price-main free-text">FREE</span>
              ) : (
                <span className="price-main">₹{course.price.toLocaleString('en-IN')}</span>
              )}
              <span className="price-mrp">₹{course.originalPrice.toLocaleString('en-IN')}</span>
            </div>
            {discount > 0 && (
              <span className="price-off">{course.price === 0 ? '100% FREE' : `${discount}% OFF`}</span>
            )}
          </div>

          <div className="batch-actions">
            <Link to={`/batch/${course.id}`} className="btn btn-outline btn-sm">
              Explore
            </Link>
            {isEnrolled ? (
              <button
                className="btn btn-success btn-sm"
                onClick={() => navigate(`/learn/${course.id}/${firstLectureId}`)}
              >
                <CheckCircle2 size={14} /> Study Now
              </button>
            ) : (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => openEnrollModal(course)}
              >
                {course.price === 0 ? 'Enroll Free' : 'Buy Now'}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
