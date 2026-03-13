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
      <div className={s.cardBody} style={{ flexDirection: 'column', alignItems: 'stretch', padding: '20px 20px' }}>
        {tab === 'preview' ? children : <Code>{code}</Code>}
      </div>
    </div>
  );
}

const TAB_CONTENT = {
  Overview:    'This is the overview panel. It displays a high-level summary of key metrics and recent activity across your account.',
  Analytics:   'Analytics panel: dive into traffic sources, conversion funnels, and cohort retention data with weekly breakdowns.',
  Settings:    'Settings panel: manage notifications, billing, team members, and API keys from this central configuration hub.',
  Integrations:'Connect third-party services including GitHub, Slack, Figma, and over 40 other tools via our REST API.',
};

const STEPS = ['Account Setup', 'Team Details', 'Plan Selection', 'Review & Launch'];

export default function NavigationPage() {
  const [activeTab, setActiveTab]   = useState('Overview');
  const [page, setPage]             = useState(4);
  const [step, setStep]             = useState(1);
  const totalPages = 12;

  const getPages = () => {
    const pages = [];
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    pages.push(1);
    if (page > 3) pages.push('…');
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push('…');
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Navigation</h1>
          <p className={s.pageDesc}>Tabs, breadcrumbs, pagination with smart ellipsis, and a multi-step wizard. All state managed via <code>useState</code>.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">4 components</span>
          <span className="badge badge-amber">useState</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Tabs */}
        <CompCard title="Tabs" badge={{ label: 'useState', color: 'amber' }}
          code={`const [active, setActive] = useState('Overview');\nconst tabs = ['Overview', 'Analytics', 'Settings', 'Integrations'];\n\n<div className="tab-group">\n  {tabs.map(t => (\n    <button\n      key={t}\n      className={active === t ? 'tab active' : 'tab'}\n      onClick={() => setActive(t)}\n    >\n      {t}\n    </button>\n  ))}\n</div>\n<div className="tab-panel">{content[active]}</div>`}>
          <div style={{ width: '100%' }}>
            <div className={s.tabGroup}>
              {Object.keys(TAB_CONTENT).map(t => (
                <button
                  key={t}
                  className={`${s.tabItem} ${activeTab === t ? s.tabItemActive : ''}`}
                  onClick={() => setActiveTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className={s.tabPanel} key={activeTab} style={{ animation: 'fadeSlideUp 0.25s var(--ease-out) both' }}>
              {TAB_CONTENT[activeTab]}
            </div>
          </div>
        </CompCard>

        {/* Breadcrumb */}
        <CompCard title="Breadcrumb" badge={{ label: 'Path', color: 'teal' }}
          code={`const path = ['Dashboard', 'Projects', 'Axiom Studio', 'Components'];\n\n<nav>\n  {path.map((item, i) => (\n    <React.Fragment key={item}>\n      {i < path.length - 1\n        ? <a href="#">{item}</a>\n        : <span className="current">{item}</span>\n      }\n      {i < path.length - 1 && <span className="sep">/</span>}\n    </React.Fragment>\n  ))}\n</nav>`}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              ['Dashboard', 'Projects', 'Axiom Studio'],
              ['Home', 'Components', 'Navigation', 'Breadcrumb'],
              ['Settings', 'Team', 'Permissions'],
            ].map((path, pi) => (
              <nav key={pi} className={s.bcList}>
                {path.map((item, i) => (
                  <React.Fragment key={item}>
                    {i < path.length - 1
                      ? <span className={s.bcItem} style={{ cursor: 'pointer', transition: 'color 0.15s' }}
                          onMouseEnter={e => e.target.style.color = 'var(--indigo-lt)'}
                          onMouseLeave={e => e.target.style.color = ''}>
                          {item}
                        </span>
                      : <span className={s.bcLast}>{item}</span>
                    }
                    {i < path.length - 1 && <span className={s.bcSep}>/</span>}
                  </React.Fragment>
                ))}
              </nav>
            ))}
          </div>
        </CompCard>

        {/* Pagination */}
        <CompCard title="Pagination" badge={{ label: 'useState', color: 'amber' }}
          code={`const [page, setPage] = useState(1);\nconst totalPages = 12;\n\n// Smart ellipsis logic\nconst getPages = () => {\n  const pages = [1];\n  if (page > 3) pages.push('…');\n  for (let i = Math.max(2, page-1); i <= Math.min(totalPages-1, page+1); i++)\n    pages.push(i);\n  if (page < totalPages-2) pages.push('…');\n  pages.push(totalPages);\n  return pages;\n};\n\n<button disabled={page===1} onClick={() => setPage(p => p-1)}>←</button>\n{getPages().map(p => p === '…'\n  ? <span>…</span>\n  : <button className={page===p ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>\n)}\n<button disabled={page===totalPages} onClick={() => setPage(p => p+1)}>→</button>`}>
          <div style={{ width: '100%' }}>
            <div className={s.pagination}>
              <button className={s.pageBtn} disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
              {getPages().map((p, i) =>
                p === '…'
                  ? <span key={`e${i}`} className={s.pageEllipsis}>…</span>
                  : <button key={p} className={`${s.pageBtn} ${page === p ? s.pageBtnActive : ''}`} onClick={() => setPage(p)}>{p}</button>
              )}
              <button className={s.pageBtn} disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next →</button>
            </div>
            <div style={{ textAlign: 'center', marginTop: 10, fontSize: '0.72rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>
              Page {page} of {totalPages} · 240 total items
            </div>
          </div>
        </CompCard>

        {/* Stepper */}
        <CompCard title="Multi-Step Wizard" badge={{ label: 'useState', color: 'rose' }}
          code={`const [step, setStep] = useState(0);\nconst steps = ['Account', 'Team', 'Plan', 'Launch'];\n\n<div className="steps">\n  {steps.map((s, i) => (\n    <div key={s} className={\n      i < step ? 'step done' :\n      i === step ? 'step active' : 'step'\n    }>\n      <div className="circle">{i < step ? '✓' : i + 1}</div>\n      <label>{s}</label>\n    </div>\n  ))}\n</div>`}>
          <div style={{ width: '100%' }}>
            <div className={s.steps}>
              {STEPS.map((label, i) => (
                <div key={label} className={`${s.stepItem} ${i < step ? s.stepDone : ''} ${i === step ? s.stepActive : ''}`}>
                  <div className={s.stepCircle}>{i < step ? '✓' : i + 1}</div>
                  <div className={s.stepLabel}>{label}</div>
                </div>
              ))}
            </div>

            {/* Step content */}
            <div style={{ marginTop: 24, padding: '20px', background: 'var(--bg-3)', borderRadius: 'var(--r-md)', border: '1px solid var(--border)', minHeight: 80, animation: 'fadeSlideUp 0.25s var(--ease-out) both' }} key={step}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>
                Step {step + 1}: {STEPS[step]}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-3)', lineHeight: 1.6 }}>
                {[
                  'Enter your name, email, and choose a secure password to create your account.',
                  'Invite team members and assign roles: Admin, Developer, or Viewer.',
                  'Select a plan. Starter is free. Pro unlocks unlimited projects and team members.',
                  'Review your settings and click Launch to go live. You can change anything later.',
                ][step]}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button className={`${s.btn} ${s['btn-ghost']} ${s['btn-sm']}`} disabled={step === 0} onClick={() => setStep(s => s - 1)}>← Back</button>
              {step < STEPS.length - 1
                ? <button className={`${s.btn} ${s['btn-primary']} ${s['btn-sm']}`} onClick={() => setStep(s => s + 1)}>Continue →</button>
                : <button className={`${s.btn} ${s['btn-success']} ${s['btn-sm']}`} onClick={() => setStep(0)}>🚀 Launch · Reset</button>
              }
            </div>
          </div>
        </CompCard>

      </div>
    </div>
  );
}
