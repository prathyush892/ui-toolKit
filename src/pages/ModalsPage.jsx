import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToast, removeToast } from '../store/slices/uiSlice';
import s from './Pages.module.css';

function Code({ children }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard?.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 1500); };
  return <div className={s.codeWrap}><button className={s.copyBtn} onClick={copy}>{copied ? '✓' : 'Copy'}</button><pre className={s.code}><code>{children}</code></pre></div>;
}
function CompCard({ title, badge, children, code, fullH }) {
  const [tab, setTab] = useState('preview');
  return (
    <div className={s.card}>
      <div className={s.cardHead}>
        <span className={s.cardTitle}>{title}</span>
        {badge && <span className={`badge badge-${badge.color}`}>{badge.label}</span>}
        <div className={s.tabs}>{['preview','code'].map(t => <button key={t} className={`${s.tab} ${tab===t?s.tabActive:''}`} onClick={()=>setTab(t)}>{t}</button>)}</div>
      </div>
      <div className={s.cardBody} style={{ minHeight: fullH || 120 }}>
        {tab === 'preview' ? children : <Code>{code}</Code>}
      </div>
    </div>
  );
}

/* ─── Toast container (fixed) ──────────────────────── */
function ToastContainer() {
  const dispatch = useDispatch();
  const toasts = useSelector(st => st.ui.toasts);
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 2000 }}>
      {toasts.map(t => (
        <div key={t.id} className={s.toastItem} style={{ '--color': { success: 'var(--green)', error: 'var(--rose)', warn: 'var(--amber)', info: 'var(--teal)' }[t.type] }}>
          <span className={s.toastIcon}>{{ success: '✓', error: '✕', warn: '⚠', info: 'ℹ' }[t.type]}</span>
          <span className={s.toastMsg}>{t.message}</span>
          <button className={s.toastClose} onClick={() => dispatch(removeToast(t.id))}>×</button>
        </div>
      ))}
    </div>
  );
}

export default function ModalsPage() {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);

  const toast = (type, message) => {
    const id = Date.now();
    dispatch(addToast({ type, message }));
    setTimeout(() => dispatch(removeToast(id)), 4000);
  };

  return (
    <div className={s.page}>
      <ToastContainer />

      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Modals & Overlays</h1>
          <p className={s.pageDesc}>Modal dialogs, confirmation prompts, slide-in drawers, and toast notifications. Toasts use <code>Redux</code> state; others use <code>useState</code>.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">4 components</span>
          <span className="badge badge-amber">useState</span>
          <span className="badge badge-teal">Redux</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Basic Modal */}
        <CompCard title="Basic Modal" badge={{ label: 'useState', color: 'amber' }}
          code={`const [open, setOpen] = useState(false);\n\n// Trigger\n<button onClick={() => setOpen(true)}>Open</button>\n\n// Portal\n{open && (\n  <div className="overlay" onClick={() => setOpen(false)}>\n    <div className="modal" onClick={e => e.stopPropagation()}>\n      <header>Title <button onClick={() => setOpen(false)}>×</button></header>\n      <main>Content here…</main>\n      <footer>\n        <button onClick={() => setOpen(false)}>Cancel</button>\n        <button className="btn-primary">Confirm</button>\n      </footer>\n    </div>\n  </div>\n)}`}>
          <button className={`${s.btn} ${s['btn-primary']} ${s['btn-md']}`} onClick={() => setShowModal(true)}>
            Open Modal
          </button>
          {showModal && (
            <div className={s.overlay} onClick={() => setShowModal(false)}>
              <div className={s.modal} onClick={e => e.stopPropagation()}>
                <div className={s.modalHead}>
                  <span className={s.modalTitle}>Edit Profile</span>
                  <button className={s.modalClose} onClick={() => setShowModal(false)}>×</button>
                </div>
                <div className={s.modalBody}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className={s.formGroup}>
                      <label className={s.formLabel}>Full Name</label>
                      <input className={s.formInput} defaultValue="Prathyush Prathipati" />
                    </div>
                    <div className={s.formGroup}>
                      <label className={s.formLabel}>Email</label>
                      <input className={s.formInput} defaultValue="p@prathyush.dev" />
                    </div>
                  </div>
                </div>
                <div className={s.modalFoot}>
                  <button className={`${s.btn} ${s['btn-ghost']} ${s['btn-sm']}`} onClick={() => setShowModal(false)}>Cancel</button>
                  <button className={`${s.btn} ${s['btn-primary']} ${s['btn-sm']}`} onClick={() => { setShowModal(false); toast('success', 'Profile updated successfully!'); }}>Save Changes</button>
                </div>
              </div>
            </div>
          )}
        </CompCard>

        {/* Confirm Dialog */}
        <CompCard title="Confirm Dialog" badge={{ label: 'useState', color: 'amber' }}
          code={`const [open, setOpen] = useState(false);\n\n<button onClick={() => setOpen(true)}>Delete</button>\n\n{open && (\n  <div className="overlay">\n    <div className="modal">\n      <h3>Are you sure?</h3>\n      <p>This action cannot be undone.</p>\n      <button className="btn-ghost">Cancel</button>\n      <button className="btn-danger">Delete</button>\n    </div>\n  </div>\n)}`}>
          <button className={`${s.btn} ${s['btn-danger']} ${s['btn-md']}`} onClick={() => setShowConfirm(true)}>
            Delete Item
          </button>
          {showConfirm && (
            <div className={s.overlay} onClick={() => setShowConfirm(false)}>
              <div className={s.modal} style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
                <div className={s.modalHead}>
                  <span className={s.modalTitle}>⚠ Delete permanently?</span>
                  <button className={s.modalClose} onClick={() => setShowConfirm(false)}>×</button>
                </div>
                <div className={s.modalBody}>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-2)', lineHeight: 1.6 }}>
                    This will permanently delete the item and all associated data. This action <strong style={{ color: 'var(--rose)' }}>cannot be undone</strong>.
                  </p>
                </div>
                <div className={s.modalFoot}>
                  <button className={`${s.btn} ${s['btn-ghost']} ${s['btn-sm']}`} onClick={() => setShowConfirm(false)}>Cancel</button>
                  <button className={`${s.btn} ${s['btn-danger']} ${s['btn-sm']}`} onClick={() => { setShowConfirm(false); toast('error', 'Item deleted.'); }}>Delete permanently</button>
                </div>
              </div>
            </div>
          )}
        </CompCard>

        {/* Drawer */}
        <CompCard title="Drawer / Sheet" badge={{ label: 'useState', color: 'amber' }}
          code={`const [open, setOpen] = useState(false);\n\n{open && (\n  <>\n    <div className="overlay" onClick={() => setOpen(false)} />\n    <aside className="drawer">\n      <header>\n        Filters\n        <button onClick={() => setOpen(false)}>×</button>\n      </header>\n      {/* drawer content */}\n    </aside>\n  </>\n)}`}>
          <button className={`${s.btn} ${s['btn-outline']} ${s['btn-md']}`} onClick={() => setShowDrawer(true)}>
            Open Drawer
          </button>
          {showDrawer && (
            <>
              <div className={s.drawerOverlay} onClick={() => setShowDrawer(false)} />
              <div className={s.drawer}>
                <div className={s.drawerHead}>
                  <span className={s.drawerTitle}>Filter Options</span>
                  <button className={s.modalClose} onClick={() => setShowDrawer(false)}>×</button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className={s.formGroup}>
                    <label className={s.formLabel}>Role</label>
                    <select className={s.formSelect}><option>All roles</option>{['Admin','Developer','Designer'].map(r => <option key={r}>{r}</option>)}</select>
                  </div>
                  <div className={s.formGroup}>
                    <label className={s.formLabel}>Status</label>
                    <select className={s.formSelect}><option>All statuses</option>{['Active','Inactive','Pending'].map(r => <option key={r}>{r}</option>)}</select>
                  </div>
                  <div style={{ marginTop: 8, display: 'flex', gap: 10 }}>
                    <button className={`${s.btn} ${s['btn-primary']} ${s['btn-sm']}`} style={{ flex: 1, justifyContent: 'center' }} onClick={() => { setShowDrawer(false); toast('success', 'Filters applied!'); }}>Apply</button>
                    <button className={`${s.btn} ${s['btn-ghost']} ${s['btn-sm']}`} onClick={() => setShowDrawer(false)}>Reset</button>
                  </div>
                </div>
              </div>
            </>
          )}
        </CompCard>

        {/* Toasts — Redux powered */}
        <CompCard title="Toast Notifications (Redux)" badge={{ label: 'Redux', color: 'teal' }}
          code={`// Redux slice\naddToast(state, { payload }) {\n  state.toasts.push({ id: Date.now(), ...payload });\n},\nremoveToast(state, { payload }) {\n  state.toasts = state.toasts.filter(t => t.id !== payload);\n},\n\n// Usage\nconst dispatch = useDispatch();\ndispatch(addToast({ type: 'success', message: 'Saved!' }));\nsetTimeout(() => dispatch(removeToast(id)), 4000);`}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[['success','✓ Changes saved!'],['error','✕ Something went wrong.'],['warn','⚠ Session expiring.'],['info','ℹ Update available.']].map(([type, msg]) => (
              <button key={type} className={`${s.btn} ${s['btn-sm']}`}
                style={{ background: { success: 'var(--green-dim)', error: 'var(--rose-dim)', warn: 'var(--amber-dim)', info: 'var(--teal-dim)' }[type], color: { success: 'var(--green)', error: 'var(--rose)', warn: 'var(--amber)', info: 'var(--teal)' }[type], border: '1px solid currentColor' }}
                onClick={() => toast(type, msg)}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </CompCard>

      </div>
    </div>
  );
}
