import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

const STORAGE_KEY = 'codewallah_state_v1';

const DEFAULT_STATE = {
  user: null,
  enrolledIds: ['excel-mastery-free', 'foundation-python-free'],
  completedLectures: ['py-1'],
  savedNotes: ['py-1'],
  quizResults: [],
  customDoubts: {},
  streakDays: 6,
  xpPoints: 420,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    const enrolled = Array.isArray(parsed.enrolledIds) ? parsed.enrolledIds : DEFAULT_STATE.enrolledIds;
    const enrolledIds = enrolled.includes('excel-mastery-free')
      ? enrolled
      : ['excel-mastery-free', ...enrolled];
    return { ...DEFAULT_STATE, ...parsed, enrolledIds };
  } catch {
    return DEFAULT_STATE;
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });
  const [enrollModal, setEnrollModal] = useState({ open: false, course: null });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const openAuthModal = useCallback((mode = 'login') => {
    setAuthModal({ open: true, mode });
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModal({ open: false, mode: 'login' });
  }, []);

  const login = useCallback((userData) => {
    setState((prev) => ({
      ...prev,
      user: userData,
      enrolledIds: prev.enrolledIds.includes('foundation-python-free')
        ? prev.enrolledIds
        : ['foundation-python-free', ...prev.enrolledIds],
    }));
    closeAuthModal();
    showToast(`Welcome back, ${userData.name}! Ready to code?`);
  }, [closeAuthModal, showToast]);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
    showToast('Logged out successfully.', 'info');
  }, [showToast]);

  const openEnrollModal = useCallback((course) => {
    setEnrollModal({ open: true, course });
  }, []);

  const closeEnrollModal = useCallback(() => {
    setEnrollModal({ open: false, course: null });
  }, []);

  const enrollInCourse = useCallback((course) => {
    setState((prev) => {
      if (prev.enrolledIds.includes(course.id)) return prev;
      return {
        ...prev,
        enrolledIds: [course.id, ...prev.enrolledIds],
        xpPoints: prev.xpPoints + (course.price === 0 ? 50 : 120),
      };
    });
    closeEnrollModal();
    showToast(`Enrolled in "${course.title}"! Opening your batch.`);
  }, [closeEnrollModal, showToast]);

  const toggleLectureComplete = useCallback((lectureId) => {
    setState((prev) => {
      const exists = prev.completedLectures.includes(lectureId);
      const completedLectures = exists
        ? prev.completedLectures.filter((id) => id !== lectureId)
        : [...prev.completedLectures, lectureId];
      return {
        ...prev,
        completedLectures,
        xpPoints: Math.max(0, prev.xpPoints + (exists ? -30 : 30)),
      };
    });
  }, []);

  const toggleSaveNote = useCallback((lectureId) => {
    setState((prev) => {
      const exists = prev.savedNotes.includes(lectureId);
      const savedNotes = exists
        ? prev.savedNotes.filter((id) => id !== lectureId)
        : [...prev.savedNotes, lectureId];
      showToast(exists ? 'Removed from saved notes.' : 'Notes bookmarked to Dashboard!', exists ? 'info' : 'success');
      return { ...prev, savedNotes };
    });
  }, [showToast]);

  const addDoubt = useCallback((lectureId, text, timestamp) => {
    const author = state.user?.name || 'Guest Learner';
    const newDoubt = {
      id: Date.now(),
      user: author,
      time: timestamp,
      text,
      reply: 'CodeWallah Doubt Bot: Tagged for TA review — avg response time ~12 mins!',
    };
    setState((prev) => ({
      ...prev,
      customDoubts: {
        ...prev.customDoubts,
        [lectureId]: [newDoubt, ...(prev.customDoubts[lectureId] || [])],
      },
    }));
    showToast('Doubt posted! Our TA will reply shortly.');
  }, [state.user, showToast]);

  const recordQuizResult = useCallback((result) => {
    setState((prev) => ({
      ...prev,
      quizResults: [result, ...prev.quizResults].slice(0, 20),
      xpPoints: prev.xpPoints + result.xpEarned,
    }));
  }, []);

  const value = {
    user: state.user,
    enrolledIds: state.enrolledIds,
    completedLectures: state.completedLectures,
    savedNotes: state.savedNotes,
    quizResults: state.quizResults,
    customDoubts: state.customDoubts,
    streakDays: state.streakDays,
    xpPoints: state.xpPoints,
    authModal,
    enrollModal,
    toasts,
    openAuthModal,
    closeAuthModal,
    login,
    logout,
    openEnrollModal,
    closeEnrollModal,
    enrollInCourse,
    toggleLectureComplete,
    toggleSaveNote,
    addDoubt,
    recordQuizResult,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
