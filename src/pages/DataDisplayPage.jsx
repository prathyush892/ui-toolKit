import React, { useState } from 'react';
import s from './Pages.module.css';

function Code({ children }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return <div className={s.codeWrap}><button className={s.copyBtn} onClick={copy}>{copied ? '✓' : 'Copy'}</button><pre className={s.code}><code>{children}</code></pre></div>;
}
function CompCard({ title, badge, children, code }) {
  const [tab, setTab] = useState('preview');
  return (
    <div className={s.card}>
      <div className={s.cardHead}>
        <span className={s.cardTitle}>{title}</span>
        {badge && <span className={`badge badge-${badge.color}`}>{badge.label}</span>}
        <div className={s.tabs}>{['preview','code'].map(t => <button key={t} className={`${s.tab} ${tab===t?s.tabActive:''}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
      </div>
      <div className={s.cardBody} style={{ flexWrap: 'wrap', alignItems: 'flex-start', padding: '20px' }}>
        {tab === 'preview' ? children : <Code>{code}</Code>}
      </div>
    </div>
  );
}

// Accordion item using useState
function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={s.accordionItem}>
      <button className={s.accordionBtn} onClick={() => setOpen(o => !o)}>
        {question}
        <span className={`${s.accordionChevron} ${open ? s.accordionChevronOpen : ''}`}>▼</span>
      </button>
      <div className={`${s.accordionBody} ${open ? s.accordionBodyOpen : ''}`}>
        {answer}
      </div>
    </div>
  );
}

const AVATAR_COLORS = ['#6366f1','#22d3ee','#f59e0b','#10b981','#f43f5e','#8b5cf6'];
const AVATAR_NAMES = ['Alice Chen','Bob M','Carol W','David K','Emma D','Frank L'];

export default function DataDisplayPage() {
  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Data Display</h1>
          <p className={s.pageDesc}>Stat cards, badge system, avatar stacks, tooltips, accordions, and timelines. Accordion uses <code>useState</code> for open/close state.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">6 components</span>
          <span className="badge badge-amber">useState</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Stat Cards */}
        <CompCard title="Stat Cards" badge={{ label: 'KPI', color: 'indigo' }}
          code={`<div className="stat-card">\n  <div className="label">Total Revenue</div>\n  <div className="value">$128,430</div>\n  <div className="delta positive">↑ 12.4% vs last month</div>\n</div>`}>
          {[
            { label: 'Total Revenue',   val: '$128,430', delta: '↑ 12.4%', pos: true  },
            { label: 'Active Users',    val: '4,821',    delta: '↑ 8.1%',  pos: true  },
            { label: 'Avg Session',     val: '4m 32s',   delta: '↓ 2.3%',  pos: false },
            { label: 'Churn Rate',      val: '1.8%',     delta: '↓ 0.4%',  pos: true  },
          ].map(c => (
            <div key={c.label} className={s.statCard}>
              <div className={s.statCardLabel}>{c.label}</div>
              <div className={s.statCardVal}>{c.val}</div>
              <div className={`${s.statCardDelta} ${!c.pos ? s.statCardDeltaNeg : ''}`}>{c.delta} vs last mo.</div>
            </div>
          ))}
        </CompCard>

        {/* Badges */}
        <CompCard title="Badges & Tags" badge={{ label: 'System', color: 'teal' }}
          code={`<span className="badge badge-indigo">Indigo</span>\n<span className="badge badge-teal">Teal</span>\n<span className="badge badge-rose">Rose</span>\n<span className="badge badge-amber">Amber</span>\n<span className="badge badge-green">Green</span>`}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, width: '100%' }}>
            <span className="badge badge-indigo">● Active</span>
            <span className="badge badge-teal">New</span>
            <span className="badge badge-rose">Error</span>
            <span className="badge badge-amber">Pending</span>
            <span className="badge badge-green">Success</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, width: '100%', marginTop: 8 }}>
            {['React','TypeScript','Redux','Node.js','GraphQL','Tailwind','Docker'].map(t => (
              <span key={t} style={{ fontSize: '0.68rem', padding: '4px 10px', background: 'var(--bg-4)', border: '1px solid var(--border-2)', borderRadius: 'var(--r-full)', color: 'var(--text-2)', fontFamily: 'var(--mono)', letterSpacing: '0.04em' }}>{t}</span>
            ))}
          </div>
        </CompCard>

        {/* Avatars */}
        <CompCard title="Avatars" badge={{ label: 'Stack', color: 'amber' }}
          code={`// Avatar group with overlap\n<div className="avatar-group">\n  {users.map((u, i) => (\n    <div\n      key={u.id}\n      className="avatar"\n      style={{ background: u.color, marginLeft: i > 0 ? -10 : 0 }}\n    >\n      {u.initials}\n    </div>\n  ))}\n  <div className="avatar avatar-count">+4</div>\n</div>`}>
          {/* Sizes */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {AVATAR_NAMES.slice(0, 4).map((n, i) => (
              <div key={n} className={`${s.avatar} ${s[['avatar-sm','avatar-sm','avatar-md','avatar-lg'][i]]}`} style={{ background: AVATAR_COLORS[i] }}>
                {n.split(' ').map(x=>x[0]).join('').slice(0,2)}
              </div>
            ))}
          </div>
          {/* Stacked group */}
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 12 }}>
            {AVATAR_NAMES.slice(0, 5).map((n, i) => (
              <div key={n} className={`${s.avatar} ${s['avatar-md']}`}
                title={n}
                style={{ background: AVATAR_COLORS[i], marginLeft: i > 0 ? -10 : 0, border: '2px solid var(--bg-2)', zIndex: 10 - i }}>
                {n.split(' ').map(x=>x[0]).join('').slice(0,2)}
              </div>
            ))}
            <div className={`${s.avatar} ${s['avatar-md']}`} style={{ background: 'var(--bg-4)', color: 'var(--text-2)', marginLeft: -10, border: '2px solid var(--bg-2)', fontSize: '0.65rem' }}>+12</div>
          </div>
          {/* User card */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--bg-3)', borderRadius: 'var(--r-md)', marginTop: 12, width: '100%' }}>
            <div className={`${s.avatar} ${s['avatar-lg']}`} style={{ background: AVATAR_COLORS[0] }}>PP</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text)' }}>Prathyush Prathipati</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-3)', fontFamily: 'var(--mono)', marginTop: 2 }}>Frontend Developer · Toronto</div>
            </div>
            <span className="badge badge-green" style={{ marginLeft: 'auto' }}>● Online</span>
          </div>
        </CompCard>

        {/* Tooltips */}
        <CompCard title="Tooltips" badge={{ label: 'CSS hover', color: 'rose' }}
          code={`/* Pure CSS tooltip */\n.tooltip-wrap {\n  position: relative;\n}\n.tooltip-wrap .tip {\n  position: absolute;\n  bottom: calc(100% + 8px);\n  left: 50%;\n  transform: translateX(-50%);\n  opacity: 0;\n  transition: opacity 0.15s;\n}\n.tooltip-wrap:hover .tip { opacity: 1; }`}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', padding: '16px 0' }}>
            {[
              { label: 'Hover me', tip: 'Default tooltip' },
              { label: 'Settings', tip: 'Open settings panel (⌘,)' },
              { label: 'Delete', tip: 'Permanently remove this item' },
              { label: '87%', tip: 'Completion rate' },
            ].map(({ label, tip }) => (
              <div key={label} className={s.tooltipWrap}>
                <button className={`${s.btn} ${s['btn-secondary']} ${s['btn-sm']}`}>{label}</button>
                <div className={s.tooltipBox}>{tip}</div>
              </div>
            ))}
          </div>
        </CompCard>

        {/* Accordion */}
        <CompCard title="Accordion (FAQ)" badge={{ label: 'useState', color: 'amber' }}
          code={`const [open, setOpen] = useState(false);\n\n<div className="accordion-item">\n  <button onClick={() => setOpen(o => !o)}>\n    {question}\n    <span style={{ transform: open ? 'rotate(180deg)' : '' }}>▼</span>\n  </button>\n  <div className={open ? 'body open' : 'body'}>\n    {answer}\n  </div>\n</div>`}>
          <div style={{ width: '100%' }}>
            {[
              { q: 'What is React.lazy?', a: 'React.lazy lets you render a dynamic import as a regular component, enabling code splitting and lazy loading of components on demand.' },
              { q: 'When should I use Redux?', a: 'Redux is ideal for large apps with complex state shared across many components, or when you need predictable state with time-travel debugging.' },
              { q: 'useState vs useReducer?', a: 'useState is perfect for simple independent state. useReducer shines when next state depends on previous state, or multiple sub-values need to change together.' },
              { q: 'What are CSS Modules?', a: 'CSS Modules scope class names locally by default, preventing style conflicts and enabling component-level styling in React applications.' },
            ].map(({ q, a }) => <AccordionItem key={q} question={q} answer={a} />)}
          </div>
        </CompCard>

        {/* Timeline */}
        <CompCard title="Timeline" badge={{ label: 'Events', color: 'green' }}
          code={`<div className="timeline">\n  {events.map(e => (\n    <div key={e.id} className="tl-item">\n      <div className="tl-left">\n        <div className="tl-dot" />\n        <div className="tl-line" />\n      </div>\n      <div className="tl-content">\n        <strong>{e.label}</strong>\n        <time>{e.date}</time>\n        <p>{e.desc}</p>\n      </div>\n    </div>\n  ))}\n</div>`}>
          <div className={s.timeline}>
            {[
              { label: 'Project Launched',     date: '2025-01-15', desc: 'Initial deployment to Vercel. CI/CD pipeline configured.' },
              { label: 'v1.1 — Charts Added',  date: '2025-02-03', desc: 'Recharts integration complete. 5 chart types.' },
              { label: 'Redux Integration',     date: '2025-02-18', desc: 'Migrated table state to Redux Toolkit slices.' },
              { label: 'v1.2 — Dark Mode',     date: '2025-03-01', desc: 'Theme toggling via Redux. CSS variable switching.' },
              { label: 'React.lazy Routing',   date: '2025-03-10', desc: 'All pages lazy-loaded with Suspense boundaries.' },
            ].map((e, i, arr) => (
              <div key={e.label} className={s.tlItem}>
                <div className={s.tlLeft}>
                  <div className={s.tlDot} />
                  {i < arr.length - 1 && <div className={s.tlLine} />}
                </div>
                <div className={s.tlContent}>
                  <div className={s.tlLabel}>{e.label}</div>
                  <div className={s.tlDate}>{e.date}</div>
                  <div className={s.tlDesc}>{e.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </CompCard>

      </div>
    </div>
  );
}
