import React, { useState, useReducer } from 'react';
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
      <div className={s.cardBody} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
        {tab === 'preview' ? children : <Code>{code}</Code>}
      </div>
    </div>
  );
}

// ─── useReducer login form ──────────────────────────────
const initForm = { email: '', password: '', remember: false, errors: {}, submitted: false };
function formReducer(state, action) {
  switch (action.type) {
    case 'SET': return { ...state, [action.field]: action.value, errors: { ...state.errors, [action.field]: '' } };
    case 'SET_ERRORS': return { ...state, errors: action.errors };
    case 'SET_SUBMITTED': return { ...state, submitted: action.value };
    case 'RESET': return initForm;
    default: return state;
  }
}
function validate(state) {
  const errors = {};
  if (!state.email.includes('@')) errors.email = 'Please enter a valid email address.';
  if (state.password.length < 6) errors.password = 'Password must be at least 6 characters.';
  return errors;
}

export default function FormsPage() {
  const [switchStates, setSwitchStates] = useState({ notifications: true, marketing: false, twofa: true });
  const [checks, setChecks] = useState({ terms: false, updates: true });
  const [radio, setRadio] = useState('standard');
  const [formState, dispatch] = useReducer(formReducer, initForm);

  const handleSubmit = () => {
    const errs = validate(formState);
    if (Object.keys(errs).length) { dispatch({ type: 'SET_ERRORS', errors: errs }); return; }
    dispatch({ type: 'SET_SUBMITTED', value: true });
  };

  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Forms</h1>
          <p className={s.pageDesc}>Form elements with validation states, switches, checkboxes, selects, and a full login form driven by <code>useReducer</code>.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">6 components</span>
          <span className="badge badge-amber">useState</span>
          <span className="badge badge-rose">useReducer</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Text Inputs */}
        <CompCard title="Text Inputs + Validation" badge={{ label: 'useState', color: 'amber' }}
          code={`const [val, setVal] = useState('');\nconst [err, setErr] = useState('');\n\n<input\n  className={err ? 'input error' : 'input'}\n  value={val}\n  onChange={e => setVal(e.target.value)}\n/>\n{err && <span className="error">{err}</span>}`}>
          <div className={s.formGroup}>
            <label className={s.formLabel}>Default input</label>
            <input className={s.formInput} placeholder="Enter your name…" />
          </div>
          <div className={s.formGroup}>
            <label className={s.formLabel}>Error state</label>
            <input className={`${s.formInput} ${s.error}`} placeholder="invalid@" defaultValue="invalid@" />
            <span className={s.formError}>Please enter a valid email address.</span>
          </div>
          <div className={s.formGroup}>
            <label className={s.formLabel}>Success state</label>
            <input className={`${s.formInput} ${s.success}`} placeholder="user@example.com" defaultValue="user@example.com" />
            <span style={{ fontSize: '0.7rem', color: 'var(--green)' }}>✓ Looks good!</span>
          </div>
          <div className={s.formGroup}>
            <label className={s.formLabel}>Disabled</label>
            <input className={s.formInput} disabled placeholder="Disabled field" style={{ opacity: 0.5 }} />
          </div>
        </CompCard>

        {/* Select & Dropdown */}
        <CompCard title="Select & Dropdown" badge={{ label: 'useState', color: 'amber' }}
          code={`const [val, setVal] = useState('');\n\n<select value={val} onChange={e => setVal(e.target.value)}>\n  <option value="">Select role…</option>\n  <option value="admin">Admin</option>\n  <option value="dev">Developer</option>\n</select>`}>
          <div className={s.formGroup}>
            <label className={s.formLabel}>Role</label>
            <select className={s.formSelect}>
              <option value="">Select role…</option>
              {['Admin','Developer','Designer','Manager','Analyst'].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className={s.formGroup}>
            <label className={s.formLabel}>Country</label>
            <select className={s.formSelect}>
              <option>Canada</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Germany</option>
            </select>
          </div>
        </CompCard>

        {/* Checkbox + Radio */}
        <CompCard title="Checkboxes & Radio" badge={{ label: 'useState', color: 'amber' }}
          code={`const [checked, setChecked] = useState(false);\n\n<div onClick={() => setChecked(c => !c)}>\n  <div className={checked ? 'checkbox checked' : 'checkbox'}>\n    {checked && <span>✓</span>}\n  </div>\n  <label>Accept terms</label>\n</div>`}>
          {Object.entries(checks).map(([key, val]) => (
            <div key={key} className={s.checkRow} onClick={() => setChecks(c => ({ ...c, [key]: !c[key] }))}>
              <div className={`${s.checkBox} ${val ? s.checked : ''}`}>
                {val && <span className={s.checkMark}>✓</span>}
              </div>
              <span className={s.checkLabel}>{key === 'terms' ? 'I accept the terms & conditions' : 'Receive product updates'}</span>
            </div>
          ))}
          <div style={{ marginTop: 8 }} />
          {['standard', 'express', 'overnight'].map(opt => (
            <div key={opt} className={s.checkRow} onClick={() => setRadio(opt)}>
              <div className={`${s.radioBox} ${radio === opt ? s.checked : ''}`}>
                <div className={s.radioInner} />
              </div>
              <span className={s.checkLabel}>{opt.charAt(0).toUpperCase() + opt.slice(1)} shipping</span>
            </div>
          ))}
        </CompCard>

        {/* Toggle Switches */}
        <CompCard title="Toggle Switches" badge={{ label: 'useState', color: 'amber' }}
          code={`const [on, setOn] = useState(false);\n\n<div className="switch-row">\n  <span>Notifications</span>\n  <button\n    className={on ? 'switch on' : 'switch'}\n    onClick={() => setOn(v => !v)}\n    role="switch"\n    aria-checked={on}\n  >\n    <span className="thumb" />\n  </button>\n</div>`}>
          {Object.entries(switchStates).map(([key, val]) => (
            <div key={key} className={s.switchRow}>
              <span className={s.switchLabel}>
                {{ notifications: 'Push notifications', marketing: 'Marketing emails', twofa: 'Two-factor auth' }[key]}
              </span>
              <div
                className={`${s.switch} ${val ? s.switchOn : ''}`}
                onClick={() => setSwitchStates(prev => ({ ...prev, [key]: !prev[key] }))}
                role="switch"
                aria-checked={val}
              >
                <div className={s.switchThumb} />
              </div>
            </div>
          ))}
        </CompCard>

        {/* Search input */}
        <CompCard title="Search Input" badge={{ label: 'useState', color: 'amber' }}
          code={`const [q, setQ] = useState('');\nconst results = data.filter(item =>\n  item.name.toLowerCase().includes(q.toLowerCase())\n);\n\n<input\n  type="search"\n  placeholder="Search…"\n  value={q}\n  onChange={e => setQ(e.target.value)}\n/>`}>
          <SearchDemo />
        </CompCard>

        {/* Full login form with useReducer */}
        <CompCard title="Login Form (useReducer)" badge={{ label: 'useReducer', color: 'rose' }}
          code={`const [state, dispatch] = useReducer(formReducer, init);\n\nfunction validate(state) {\n  const errors = {};\n  if (!state.email.includes('@')) errors.email = 'Invalid email';\n  if (state.password.length < 6) errors.password = 'Too short';\n  return errors;\n}\n\nconst handleSubmit = () => {\n  const errs = validate(state);\n  if (Object.keys(errs).length) {\n    dispatch({ type: 'SET_ERRORS', errors: errs });\n    return;\n  }\n  // proceed...\n};`}>
          {formState.submitted ? (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{ fontSize: '2rem', marginBottom: 8 }}>✅</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--green)', fontWeight: 600 }}>Login successful!</div>
              <button className={s.btn + ' ' + s['btn-ghost'] + ' ' + s['btn-sm']} style={{ marginTop: 12 }} onClick={() => dispatch({ type: 'RESET' })}>Reset form</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', maxWidth: 340 }}>
              <div className={s.formGroup}>
                <label className={s.formLabel}>Email</label>
                <input
                  className={`${s.formInput} ${formState.errors.email ? s.error : ''}`}
                  placeholder="you@company.com"
                  value={formState.email}
                  onChange={e => dispatch({ type: 'SET', field: 'email', value: e.target.value })}
                />
                {formState.errors.email && <span className={s.formError}>{formState.errors.email}</span>}
              </div>
              <div className={s.formGroup}>
                <label className={s.formLabel}>Password</label>
                <input
                  type="password"
                  className={`${s.formInput} ${formState.errors.password ? s.error : ''}`}
                  placeholder="Min. 6 characters"
                  value={formState.password}
                  onChange={e => dispatch({ type: 'SET', field: 'password', value: e.target.value })}
                />
                {formState.errors.password && <span className={s.formError}>{formState.errors.password}</span>}
              </div>
              <div className={s.checkRow} onClick={() => dispatch({ type: 'SET', field: 'remember', value: !formState.remember })}>
                <div className={`${s.checkBox} ${formState.remember ? s.checked : ''}`}>{formState.remember && <span className={s.checkMark}>✓</span>}</div>
                <span className={s.checkLabel}>Remember me for 30 days</span>
              </div>
              <button className={`${s.btn} ${s['btn-primary']} ${s['btn-md']}`} style={{ width: '100%', justifyContent: 'center' }} onClick={handleSubmit}>
                Sign in
              </button>
            </div>
          )}
        </CompCard>

      </div>
    </div>
  );
}

// Search demo subcomponent
const PEOPLE = ['Alice Chen','Bob Martinez','Carol White','David Kim','Emma Davis','Frank Lee','Grace Patel','Henry Wu'];
function SearchDemo() {
  const [q, setQ] = useState('');
  const results = q ? PEOPLE.filter(p => p.toLowerCase().includes(q.toLowerCase())) : [];
  return (
    <div style={{ width: '100%', maxWidth: 300 }}>
      <div className={s.tableSearch} style={{ width: '100%', maxWidth: '100%' }}>
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="var(--text-3)" strokeWidth="1.5"/><path d="M11 11l3 3" stroke="var(--text-3)" strokeWidth="1.5" strokeLinecap="round"/></svg>
        <input className={s.tableSearchInput} style={{ width: '100%' }} placeholder="Search people…" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      {results.length > 0 && (
        <div style={{ marginTop: 6, background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)', overflow: 'hidden' }}>
          {results.map(r => (
            <div key={r} style={{ padding: '8px 12px', fontSize: '0.82rem', color: 'var(--text-2)', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
              onMouseEnter={e => e.target.style.background = 'var(--indigo-dim)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}
              onClick={() => setQ(r)}
            >{r}</div>
          ))}
        </div>
      )}
      {q && results.length === 0 && <div style={{ marginTop: 6, fontSize: '0.78rem', color: 'var(--text-3)', padding: '8px 4px' }}>No results for "{q}"</div>}
    </div>
  );
}
