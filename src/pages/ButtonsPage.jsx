import React, { useState } from 'react';
import s from './Pages.module.css';

// ─── Reusable mini button components ───────────────────
function Btn({ variant = 'primary', size = 'md', loading, disabled, icon, children, onClick }) {
  const cls = [s.btn, s[`btn-${variant}`], s[`btn-${size}`], loading && s['btn-loading'], disabled && s['btn-disabled']].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={disabled || loading} onClick={onClick}>
      {loading && <span className={s.spinner} />}
      {icon && !loading && <span className={s.btnIcon}>{icon}</span>}
      {children}
    </button>
  );
}

// ─── Code snippet component ─────────────────────────────
function Code({ children }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className={s.codeWrap}>
      <button className={s.copyBtn} onClick={copy}>{copied ? '✓ Copied' : 'Copy'}</button>
      <pre className={s.code}><code>{children}</code></pre>
    </div>
  );
}

// ─── Component card ─────────────────────────────────────
function CompCard({ title, badge, children, code }) {
  const [tab, setTab] = useState('preview');
  return (
    <div className={s.card}>
      <div className={s.cardHead}>
        <span className={s.cardTitle}>{title}</span>
        {badge && <span className={`badge badge-${badge.color}`}>{badge.label}</span>}
        <div className={s.tabs}>
          {['preview','code'].map(t => (
            <button key={t} className={`${s.tab} ${tab===t ? s.tabActive : ''}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </div>
      <div className={s.cardBody}>
        {tab === 'preview' ? children : <Code>{code}</Code>}
      </div>
    </div>
  );
}

// ─── BUTTONS PAGE ───────────────────────────────────────
export default function ButtonsPage() {
  const [loadingId, setLoadingId] = useState(null);
  const [toggleA, setToggleA] = useState(false);
  const [toggleB, setToggleB] = useState(true);
  const [segment, setSegment] = useState('month');
  const [count, setCount] = useState(0);

  const simulateLoad = (id) => {
    setLoadingId(id);
    setTimeout(() => setLoadingId(null), 2000);
  };

  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Buttons</h1>
          <p className={s.pageDesc}>Interactive button components with variants, states, sizes, and loading patterns. All use <code>useState</code> for interactivity.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">8 components</span>
          <span className="badge badge-teal">useState</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Primary variants */}
        <CompCard title="Button Variants" badge={{ label: 'Variants', color: 'indigo' }}
          code={`<button className="btn-primary">Primary</button>\n<button className="btn-secondary">Secondary</button>\n<button className="btn-ghost">Ghost</button>\n<button className="btn-outline">Outline</button>\n<button className="btn-danger">Danger</button>`}>
          <Btn variant="primary">Primary</Btn>
          <Btn variant="secondary">Secondary</Btn>
          <Btn variant="ghost">Ghost</Btn>
          <Btn variant="outline">Outline</Btn>
          <Btn variant="danger">Danger</Btn>
          <Btn variant="success">Success</Btn>
        </CompCard>

        {/* Sizes */}
        <CompCard title="Button Sizes" badge={{ label: 'Responsive', color: 'teal' }}
          code={`<button className="btn btn-primary btn-xs">XSmall</button>\n<button className="btn btn-primary btn-sm">Small</button>\n<button className="btn btn-primary btn-md">Medium</button>\n<button className="btn btn-primary btn-lg">Large</button>`}>
          <Btn variant="primary" size="xs">XSmall</Btn>
          <Btn variant="primary" size="sm">Small</Btn>
          <Btn variant="primary" size="md">Medium</Btn>
          <Btn variant="primary" size="lg">Large</Btn>
        </CompCard>

        {/* Loading button with useState */}
        <CompCard title="Loading Button" badge={{ label: 'useState', color: 'amber' }}
          code={`const [loading, setLoading] = useState(false);\n\nconst handleClick = async () => {\n  setLoading(true);\n  await someAsyncFn();\n  setLoading(false);\n};\n\n<button disabled={loading} onClick={handleClick}>\n  {loading ? <Spinner /> : 'Submit'}\n</button>`}>
          <Btn variant="primary" loading={loadingId === 'a'} onClick={() => simulateLoad('a')}>
            {loadingId === 'a' ? 'Saving…' : 'Save Changes'}
          </Btn>
          <Btn variant="secondary" loading={loadingId === 'b'} onClick={() => simulateLoad('b')}>
            {loadingId === 'b' ? 'Loading…' : 'Fetch Data'}
          </Btn>
          <Btn variant="outline" loading={loadingId === 'c'} onClick={() => simulateLoad('c')}>
            {loadingId === 'c' ? 'Uploading…' : 'Upload File'}
          </Btn>
        </CompCard>

        {/* Icon buttons */}
        <CompCard title="Icon Buttons" badge={{ label: 'SVG Icons', color: 'teal' }}
          code={`<button className="btn btn-primary">\n  <svg>...</svg>\n  Download\n</button>\n<button className="btn btn-ghost icon-only" aria-label="Settings">\n  <svg>...</svg>\n</button>`}>
          <Btn variant="primary" icon="↓">Download</Btn>
          <Btn variant="outline" icon="✉">Send Email</Btn>
          <Btn variant="ghost" icon="★">Bookmark</Btn>
          <button className={s.iconOnly} title="Settings">⚙</button>
          <button className={s.iconOnly} title="Delete" style={{ color: 'var(--rose)' }}>✕</button>
          <button className={s.iconOnly} title="Add" style={{ color: 'var(--green)' }}>+</button>
        </CompCard>

        {/* Toggle buttons with useState */}
        <CompCard title="Toggle Buttons" badge={{ label: 'useState', color: 'amber' }}
          code={`const [active, setActive] = useState(false);\n\n<button\n  className={active ? 'btn-active' : 'btn-ghost'}\n  onClick={() => setActive(a => !a)}\n>\n  {active ? 'Following' : 'Follow'}\n</button>`}>
          <button className={`${s.toggleBtn} ${toggleA ? s.toggleOn : ''}`} onClick={() => setToggleA(a => !a)}>
            <span>{toggleA ? '★' : '☆'}</span>
            {toggleA ? 'Bookmarked' : 'Bookmark'}
          </button>
          <button className={`${s.toggleBtn} ${toggleB ? s.toggleOnGreen : ''}`} onClick={() => setToggleB(a => !a)}>
            <span>{toggleB ? '♥' : '♡'}</span>
            {toggleB ? 'Liked' : 'Like'}
          </button>
        </CompCard>

        {/* Segmented control */}
        <CompCard title="Segmented Control" badge={{ label: 'useState', color: 'amber' }}
          code={`const [active, setActive] = useState('month');\nconst options = ['day', 'week', 'month', 'year'];\n\n<div className="segment-group">\n  {options.map(o => (\n    <button\n      key={o}\n      className={active === o ? 'active' : ''}\n      onClick={() => setActive(o)}\n    >{o}</button>\n  ))}\n</div>`}>
          <div className={s.segment}>
            {['Day', 'Week', 'Month', 'Year'].map(o => (
              <button
                key={o}
                className={`${s.segItem} ${segment === o.toLowerCase() ? s.segActive : ''}`}
                onClick={() => setSegment(o.toLowerCase())}
              >{o}</button>
            ))}
          </div>
        </CompCard>

        {/* Counter button */}
        <CompCard title="Counter Button" badge={{ label: 'useState', color: 'amber' }}
          code={`const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(c => c - 1)}>−</button>\n<span>{count}</span>\n<button onClick={() => setCount(c => c + 1)}>+</button>\n<button onClick={() => setCount(0)}>Reset</button>`}>
          <div className={s.counter}>
            <button className={s.counterBtn} onClick={() => setCount(c => Math.max(0, c - 1))}>−</button>
            <span className={s.counterVal}>{count}</span>
            <button className={s.counterBtn} onClick={() => setCount(c => c + 1)}>+</button>
          </div>
          <Btn variant="ghost" onClick={() => setCount(0)}>Reset</Btn>
        </CompCard>

        {/* FAB */}
        <CompCard title="Floating Action Button" badge={{ label: 'FAB', color: 'indigo' }}
          code={`<button className="fab" aria-label="Add item">\n  <svg>+</svg>\n</button>\n<button className="fab fab-extended">\n  <svg>+</svg>\n  New Project\n</button>`}>
          <button className={s.fab} title="Add">＋</button>
          <button className={s.fabExtended}>
            <span>＋</span> New Project
          </button>
        </CompCard>

      </div>
    </div>
  );
}
