import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme, setSearchQuery, setActiveCategory, toggleSidebar } from '../store/slices/uiSlice';
import { components, categories } from '../data/registry';
import s from './Header.module.css';

export default function Header() {
  const dispatch = useDispatch();
  const { theme, activeCategory, searchQuery } = useSelector(st => st.ui);
  const [localQ, setLocalQ] = useState('');
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);

  const catLabel = categories.find(c => c.id === activeCategory)?.label ?? '';

  // Live search
  const handleSearch = useCallback((q) => {
    setLocalQ(q);
    dispatch(setSearchQuery(q));
    if (!q.trim()) { setResults([]); setShowResults(false); return; }
    const lower = q.toLowerCase();
    const hits = components.filter(c =>
      c.label.toLowerCase().includes(lower) ||
      c.tags.some(t => t.includes(lower)) ||
      c.category.includes(lower)
    ).slice(0, 8);
    setResults(hits);
    setShowResults(true);
  }, [dispatch]);

  const pickResult = (comp) => {
    dispatch(setActiveCategory(comp.category));
    setLocalQ('');
    setResults([]);
    setShowResults(false);
  };

  // Close on outside click
  useEffect(() => {
    const fn = (e) => { if (!searchRef.current?.contains(e.target)) setShowResults(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  return (
    <header className={s.header}>
      {/* Left: hamburger + breadcrumb */}
      <div className={s.left}>
        <button className={s.burger} onClick={() => dispatch(toggleSidebar())} aria-label="Toggle sidebar">
          <span /><span /><span />
        </button>
        <div className={s.breadcrumb}>
          <span className={s.breadRoot}>UIKit</span>
          <span className={s.breadSep}>/</span>
          <span className={s.breadCurrent}>{catLabel}</span>
        </div>
      </div>

      {/* Center: search */}
      <div className={s.searchWrap} ref={searchRef}>
        <div className={s.searchBox}>
          <svg className={s.searchIcon} width="14" height="14" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            className={s.searchInput}
            placeholder="Search components… (⌘K)"
            value={localQ}
            onChange={e => handleSearch(e.target.value)}
            onFocus={() => localQ && setShowResults(true)}
          />
          {localQ && (
            <button className={s.searchClear} onClick={() => handleSearch('')}>×</button>
          )}
          <kbd className={s.kbd}>⌘K</kbd>
        </div>

        {/* Dropdown results */}
        {showResults && results.length > 0 && (
          <div className={s.results}>
            {results.map(r => {
              const cat = categories.find(c => c.id === r.category);
              return (
                <button key={r.id} className={s.resultItem} onClick={() => pickResult(r)}>
                  <span className={s.resultIcon}>{cat?.icon}</span>
                  <div>
                    <div className={s.resultLabel}>{r.label}</div>
                    <div className={s.resultCat}>{cat?.label}</div>
                  </div>
                  <span className={s.resultArrow}>→</span>
                </button>
              );
            })}
          </div>
        )}
        {showResults && localQ && results.length === 0 && (
          <div className={s.results}>
            <div className={s.noResults}>No components found for "<strong>{localQ}</strong>"</div>
          </div>
        )}
      </div>

      {/* Right: controls */}
      <div className={s.right}>
        <a href="https://github.com/prathyush892" target="_blank" rel="noopener noreferrer" className={s.iconBtn} title="GitHub">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
        </a>

        <button className={s.themeBtn} onClick={() => dispatch(toggleTheme())} title="Toggle theme">
          {theme === 'dark'
            ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
          }
        </button>

        <div className={s.versionChip}>
          <span className={s.versionDot} />
          v1.0.0
        </div>
      </div>
    </header>
  );
}
