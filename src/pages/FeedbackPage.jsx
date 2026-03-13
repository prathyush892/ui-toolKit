import React, { useState, useEffect } from 'react';
import s from './Pages.module.css';

function Code({ children }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return <div className={s.codeWrap}><button className={s.copyBtn} onClick={copy}>{copied ? '✓' : 'Copy'}</button><pre className={s.code}><code>{children}</code></pre></div>;
}
function CompCard({ title, badge, children, code, col }) {
  const [tab, setTab] = useState('preview');
  return (
    <div className={s.card} style={col ? { gridColumn: '1 / -1' } : {}}>
      <div className={s.cardHead}>
        <span className={s.cardTitle}>{title}</span>
        {badge && <span className={`badge badge-${badge.color}`}>{badge.label}</span>}
        <div className={s.tabs}>{['preview','code'].map(t => <button key={t} className={`${s.tab} ${tab===t?s.tabActive:''}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
      </div>
      <div className={s.cardBody} style={{ flexDirection: 'column', alignItems: 'stretch', gap: 10, padding: '20px 20px' }}>
        {tab === 'preview' ? children : <Code>{code}</Code>}
      </div>
    </div>
  );
}

// Animated progress bar using useState + useEffect
function AnimatedProgress({ label, value, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(value), 200); return () => clearTimeout(t); }, [value]);
  return (
    <div className={s.progressWrap}>
      <div className={s.progressLabel}><span>{label}</span><span>{value}%</span></div>
      <div className={s.progressTrack}>
        <div className={s.progressFill} style={{ width: `${width}%`, background: color }} />
      </div>
    </div>
  );
}

// Spinner variants
function Spinner({ size = 20, color = 'var(--indigo)', thickness = 2 }) {
  return (
    <div style={{
      width: size, height: size,
      border: `${thickness}px solid var(--border-2)`,
      borderTopColor: color,
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      flexShrink: 0,
    }} />
  );
}

// Skeleton block
function Skel({ w, h, radius = 4, style = {} }) {
  return <div className={s.skel} style={{ width: w, height: h, borderRadius: radius, flexShrink: 0, ...style }} />;
}

export default function FeedbackPage() {
  const [progress, setProgress] = useState({ revenue: 72, users: 48, conversion: 91, uptime: 99 });
  const [dismissed, setDismissed] = useState([]);

  const dismiss = (id) => setDismissed(d => [...d, id]);

  const alerts = [
    { id: 'info',    type: 'alertInfo',    icon: 'ℹ', title: 'Update available',   msg: 'A new version (v2.4.1) is ready to install.' },
    { id: 'success', type: 'alertSuccess', icon: '✓', title: 'Deployment complete', msg: 'Your app is live at app.axiomstudio.co.' },
    { id: 'warn',    type: 'alertWarn',    icon: '⚠', title: 'High memory usage',   msg: 'Your instance is using 89% of available RAM.' },
    { id: 'danger',  type: 'alertDanger',  icon: '✕', title: 'Build failed',        msg: 'Exit code 1 in src/api/client.ts at line 42.' },
  ];

  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Feedback</h1>
          <p className={s.pageDesc}>Alert banners, animated progress bars, skeleton loaders, spinner variants, and empty states. Progress uses <code>useEffect</code> for entrance animation.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">5 components</span>
          <span className="badge badge-amber">useState</span>
          <span className="badge badge-teal">useEffect</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Alerts */}
        <CompCard title="Alert Banners" badge={{ label: 'Dismissible', color: 'indigo' }}
          code={`const [dismissed, setDismissed] = useState([]);\n\n{alerts.filter(a => !dismissed.includes(a.id)).map(a => (\n  <div key={a.id} className={\`alert alert-\${a.type}\`}>\n    <span className="icon">{a.icon}</span>\n    <div className="body">\n      <strong>{a.title}</strong>\n      <p>{a.msg}</p>\n    </div>\n    <button onClick={() => setDismissed(d => [...d, a.id])}>×</button>\n  </div>\n))}`}>
          {alerts.filter(a => !dismissed.includes(a.id)).map(a => (
            <div key={a.id} className={`${s.alert} ${s[a.type]}`} style={{ animation: 'fadeSlideUp 0.3s var(--ease-out) both' }}>
              <span className={s.alertIcon}>{a.icon}</span>
              <div className={s.alertBody}>
                <div className={s.alertTitle}>{a.title}</div>
                <div className={s.alertMsg}>{a.msg}</div>
              </div>
              <button style={{ marginLeft: 'auto', opacity: 0.6, fontSize: '1rem', padding: '0 4px', color: 'inherit' }} onClick={() => dismiss(a.id)}>×</button>
            </div>
          ))}
          {dismissed.length === alerts.length && (
            <div style={{ textAlign: 'center', padding: '8px 0' }}>
              <button className={`${s.btn} ${s['btn-ghost']} ${s['btn-sm']}`} onClick={() => setDismissed([])}>
                Restore all alerts
              </button>
            </div>
          )}
        </CompCard>

        {/* Progress Bars */}
        <CompCard title="Progress Bars" badge={{ label: 'useEffect', color: 'teal' }}
          code={`const [width, setWidth] = useState(0);\n\nuseEffect(() => {\n  // Animate on mount\n  const t = setTimeout(() => setWidth(targetValue), 200);\n  return () => clearTimeout(t);\n}, [targetValue]);\n\n<div className="track">\n  <div className="fill" style={{ width: \`\${width}%\` }} />\n</div>`}>
          <AnimatedProgress label="Revenue Goal"   value={progress.revenue}    color="var(--indigo)" />
          <AnimatedProgress label="User Signups"   value={progress.users}      color="var(--teal)" />
          <AnimatedProgress label="Conversion Rate" value={progress.conversion} color="var(--green)" />
          <AnimatedProgress label="Uptime"          value={progress.uptime}    color="var(--amber)" />
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button className={`${s.btn} ${s['btn-sm']} ${s['btn-outline']}`} onClick={() => setProgress({ revenue: Math.round(Math.random()*100), users: Math.round(Math.random()*100), conversion: Math.round(Math.random()*100), uptime: Math.round(Math.random()*30+70) })}>
              Randomize
            </button>
          </div>
        </CompCard>

        {/* Skeleton Loaders */}
        <CompCard title="Skeleton Loaders" badge={{ label: 'CSS Animation', color: 'amber' }}
          code={`/* CSS shimmer animation */\n.skeleton {\n  background: var(--bg-3);\n  border-radius: 4px;\n  overflow: hidden;\n  position: relative;\n}\n.skeleton::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(\n    90deg, transparent, rgba(255,255,255,0.06), transparent\n  );\n  animation: shimmer 1.4s ease infinite;\n}`}>
          {/* Card skeleton */}
          <div style={{ width: '100%', background: 'var(--bg-3)', borderRadius: 'var(--r-md)', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Skel w={40} h={40} radius={20} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                <Skel w="60%" h={12} />
                <Skel w="40%" h={10} />
              </div>
            </div>
            <Skel w="100%" h={10} />
            <Skel w="90%"  h={10} />
            <Skel w="75%"  h={10} />
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <Skel w={80} h={28} radius={6} />
              <Skel w={60} h={28} radius={6} />
            </div>
          </div>
          {/* List skeletons */}
          {[1,2,3].map(i => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <Skel w={32} h={32} radius={16} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                <Skel w={`${60 + i*12}%`} h={10} />
                <Skel w="35%" h={9} />
              </div>
              <Skel w={50} h={22} radius={4} />
            </div>
          ))}
        </CompCard>

        {/* Spinners */}
        <CompCard title="Spinners" badge={{ label: 'CSS', color: 'rose' }}
          code={`/* CSS keyframes spin */\n@keyframes spin { to { transform: rotate(360deg); } }\n\n.spinner {\n  width: 20px;\n  height: 20px;\n  border: 2px solid var(--border-2);\n  border-top-color: var(--indigo);\n  border-radius: 50%;\n  animation: spin 0.7s linear infinite;\n}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Spinner size={16} color="var(--indigo)" />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>sm</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Spinner size={24} color="var(--teal)" />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>md</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Spinner size={36} color="var(--amber)" thickness={3} />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>lg</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <Spinner size={48} color="var(--green)" thickness={4} />
              <span style={{ fontSize: '0.65rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>xl</span>
            </div>
          </div>
          {/* Inline loading state */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--bg-3)', borderRadius: 'var(--r-md)', marginTop: 4 }}>
            <Spinner size={14} color="var(--indigo)" />
            <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}>Syncing data with server…</span>
          </div>
        </CompCard>

        {/* Empty States */}
        <CompCard title="Empty States" badge={{ label: 'UI Pattern', color: 'green' }}
          code={`function EmptyState({ icon, title, description, action }) {\n  return (\n    <div className="empty">\n      <div className="empty-icon">{icon}</div>\n      <h3>{title}</h3>\n      <p>{description}</p>\n      {action && <button>{action}</button>}\n    </div>\n  );\n}`}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
            {[
              { icon: '📭', title: 'No messages', desc: 'Your inbox is empty.', btn: 'Compose' },
              { icon: '🔍', title: 'No results', desc: 'Try different search terms.', btn: null },
              { icon: '📊', title: 'No data yet', desc: 'Add your first data point.', btn: 'Add data' },
            ].map(e => (
              <div key={e.title} style={{ flex: '1 1 160px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '24px 16px', background: 'var(--bg-3)', borderRadius: 'var(--r-lg)', border: '1px dashed var(--border-2)', textAlign: 'center', minWidth: 140 }}>
                <span style={{ fontSize: '2rem' }}>{e.icon}</span>
                <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--text)' }}>{e.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{e.desc}</div>
                {e.btn && <button className={`${s.btn} ${s['btn-primary']} ${s['btn-xs']}`} style={{ marginTop: 4 }}>{e.btn}</button>}
              </div>
            ))}
          </div>
        </CompCard>

      </div>
    </div>
  );
}
