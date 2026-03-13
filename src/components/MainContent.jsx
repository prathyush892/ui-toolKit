import React, { Suspense, lazy, useEffect } from 'react';
import { useSelector } from 'react-redux';
import s from './MainContent.module.css';

// ── React.lazy: each page loads only when needed ──────────
const ButtonsPage     = lazy(() => import('../pages/ButtonsPage'));
const FormsPage       = lazy(() => import('../pages/FormsPage'));
const ModalsPage      = lazy(() => import('../pages/ModalsPage'));
const TablesPage      = lazy(() => import('../pages/TablesPage'));
const ChartsPage      = lazy(() => import('../pages/ChartsPage'));
const FeedbackPage    = lazy(() => import('../pages/FeedbackPage'));
const DataDisplayPage = lazy(() => import('../pages/DataDisplayPage'));
const NavigationPage  = lazy(() => import('../pages/NavigationPage'));

const PAGE_MAP = {
  buttons:     ButtonsPage,
  forms:       FormsPage,
  modals:      ModalsPage,
  tables:      TablesPage,
  charts:      ChartsPage,
  feedback:    FeedbackPage,
  datadisplay: DataDisplayPage,
  navigation:  NavigationPage,
};

// Skeleton while lazy page loads
function PageSkeleton() {
  return (
    <div className={s.skeleton}>
      <div className={s.skelHead}>
        <div className={s.skelTitle} />
        <div className={s.skelDesc} />
      </div>
      <div className={s.skelGrid}>
        {[...Array(4)].map((_, i) => (
          <div key={i} className={s.skelCard}>
            <div className={s.skelCardHead} />
            <div className={s.skelCardBody} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MainContent() {
  const { activeCategory, sidebarOpen } = useSelector(st => st.ui);
  const ActivePage = PAGE_MAP[activeCategory] ?? ButtonsPage;

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  return (
    <main className={`${s.main} ${!sidebarOpen ? s.mainFull : ''}`}>
      <Suspense fallback={<PageSkeleton />}>
        <ActivePage key={activeCategory} />
      </Suspense>
    </main>
  );
}
