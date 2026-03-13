import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setActiveCategory } from '../store/slices/uiSlice';
import { categories, components } from '../data/registry';
import s from './Sidebar.module.css';

export default function Sidebar() {
  const dispatch = useDispatch();
  const { activeCategory, sidebarOpen } = useSelector(st => st.ui);

  if (!sidebarOpen) return null;

  return (
    <aside className={s.sidebar}>
      {/* Logo */}
      <div className={s.logo}>
        <div className={s.logoIcon}>
          <span>UI</span>
        </div>
        <div>
          <div className={s.logoTitle}>UIKit</div>
          <div className={s.logoSub}>Component Showcase</div>
        </div>
      </div>

      <div className={s.divider} />

      {/* Nav */}
      <nav className={s.nav}>
        <div className={s.navLabel}>Components</div>
        {categories.map(cat => {
          const count = components.filter(c => c.category === cat.id).length;
          return (
            <button
              key={cat.id}
              className={`${s.navItem} ${activeCategory === cat.id ? s.active : ''}`}
              onClick={() => dispatch(setActiveCategory(cat.id))}
            >
              <span className={s.navIcon}>{cat.icon}</span>
              <span className={s.navLabel2}>{cat.label}</span>
              <span className={s.navCount}>{count}</span>
            </button>
          );
        })}
      </nav>

      <div className={s.divider} />

      {/* Tech stack badges */}
      <div className={s.stack}>
        <div className={s.navLabel}>Tech Stack</div>
        {[
          { label: 'React 18',        color: '#61dafb' },
          { label: 'Redux Toolkit',   color: '#764abc' },
          { label: 'React.lazy',      color: '#6366f1' },
          { label: 'Recharts',        color: '#22d3ee' },
          { label: 'CSS Modules',     color: '#f59e0b' },
        ].map(t => (
          <div key={t.label} className={s.stackItem}>
            <span className={s.stackDot} style={{ background: t.color }} />
            {t.label}
          </div>
        ))}
      </div>

      <div className={s.footer}>
        <div className={s.footerName}>Prathyush Prathipati</div>
        <div className={s.footerSub}>Frontend Developer · Toronto</div>
      </div>
    </aside>
  );
}
