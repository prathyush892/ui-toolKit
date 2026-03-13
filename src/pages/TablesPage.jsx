import React, { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setPage, setSort, setFilterStatus, setFilterRole,
  toggleRowSelect, toggleSelectAll, clearSelection
} from '../store/slices/dataSlice';
import s from './Pages.module.css';

const STATUS_DOT = { Active: 'var(--green)', Inactive: 'var(--text-3)', Pending: 'var(--amber)' };
const ROLE_COLORS = { Admin: 'indigo', Developer: 'teal', Designer: 'rose', Manager: 'amber', Analyst: 'green' };

export default function TablesPage() {
  const dispatch = useDispatch();
  const { users, currentPage, rowsPerPage, sortField, sortDir, filterStatus, filterRole, selectedRows } = useSelector(st => st.data);
  const [localSearch, setLocalSearch] = useState('');

  // Derived filtered + sorted + paginated data
  const filtered = useMemo(() => {
    let rows = [...users];
    if (filterStatus !== 'all') rows = rows.filter(u => u.status === filterStatus);
    if (filterRole   !== 'all') rows = rows.filter(u => u.role === filterRole);
    if (localSearch)            rows = rows.filter(u => u.name.toLowerCase().includes(localSearch.toLowerCase()) || u.email.toLowerCase().includes(localSearch.toLowerCase()));
    rows.sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return rows;
  }, [users, filterStatus, filterRole, localSearch, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const pageRows   = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  const SortTh = ({ field, label }) => {
    const active = sortField === field;
    return (
      <th className={active ? s.sortActive : ''} onClick={() => dispatch(setSort(field))}>
        {label} <span className={s.sortIcon}>{active ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}</span>
      </th>
    );
  };

  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Data Tables</h1>
          <p className={s.pageDesc}>Full-featured table powered entirely by <code>Redux</code>: sort, filter, search, pagination, and multi-row selection — all state in the Redux store.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-teal">Redux Toolkit</span>
          <span className="badge badge-indigo">{filtered.length} rows</span>
          {selectedRows.length > 0 && <span className="badge badge-amber">{selectedRows.length} selected</span>}
        </div>
      </div>

      <div className={s.card} style={{ borderRadius: 'var(--r-lg)', overflow: 'hidden', marginBottom: 20 }}>
        <div className={s.cardHead} style={{ flexWrap: 'wrap', gap: 10 }}>
          <span className={s.cardTitle}>User Management</span>

          {/* Toolbar */}
          <div className={s.tableSearch}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="5" stroke="var(--text-3)" strokeWidth="1.5"/><path d="M11 11l3 3" stroke="var(--text-3)" strokeWidth="1.5" strokeLinecap="round"/></svg>
            <input className={s.tableSearchInput} placeholder="Search name or email…" value={localSearch} onChange={e => { setLocalSearch(e.target.value); dispatch(setPage(1)); }} />
          </div>

          <select className={s.filterSelect} value={filterStatus} onChange={e => dispatch(setFilterStatus(e.target.value))}>
            <option value="all">All status</option>
            {['Active','Inactive','Pending'].map(v => <option key={v}>{v}</option>)}
          </select>

          <select className={s.filterSelect} value={filterRole} onChange={e => dispatch(setFilterRole(e.target.value))}>
            <option value="all">All roles</option>
            {['Admin','Developer','Designer','Manager','Analyst'].map(v => <option key={v}>{v}</option>)}
          </select>

          {selectedRows.length > 0 && (
            <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
              <button className={`${s.btn} ${s['btn-sm']} ${s['btn-danger']}`} onClick={() => dispatch(clearSelection())}>
                Clear ({selectedRows.length})
              </button>
            </div>
          )}
        </div>

        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th style={{ width: 40 }}>
                  <div className={s.checkBox + (selectedRows.length === pageRows.length && pageRows.length > 0 ? ' ' + s.checked : '')} style={{ width: 16, height: 16 }}
                    onClick={() => dispatch(toggleSelectAll(pageRows))}>
                    {selectedRows.length === pageRows.length && pageRows.length > 0 && <span className={s.checkMark}>✓</span>}
                  </div>
                </th>
                <SortTh field="id"     label="#" />
                <SortTh field="name"   label="Name" />
                <SortTh field="role"   label="Role" />
                <SortTh field="status" label="Status" />
                <SortTh field="joined" label="Joined" />
                <SortTh field="score"  label="Score" />
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map(user => {
                const sel = selectedRows.includes(user.id);
                return (
                  <tr key={user.id} style={{ background: sel ? 'var(--indigo-dim)' : '' }}>
                    <td>
                      <div className={`${s.checkBox} ${sel ? s.checked : ''}`} style={{ width: 16, height: 16 }} onClick={() => dispatch(toggleRowSelect(user.id))}>
                        {sel && <span className={s.checkMark}>✓</span>}
                      </div>
                    </td>
                    <td style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--text-3)' }}>{String(user.id).padStart(3,'0')}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className={`${s.avatar} ${s['avatar-sm']}`} style={{ background: `hsl(${user.id * 47}, 60%, 45%)` }}>
                          {user.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 500, fontSize: '0.82rem', color: 'var(--text)' }}>{user.name}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className={`badge badge-${ROLE_COLORS[user.role]}`}>{user.role}</span></td>
                    <td>
                      <div className={s.statusBadge + ' ' + s[`status${user.status}`]}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: STATUS_DOT[user.status], display: 'inline-block' }} />
                        {user.status}
                      </div>
                    </td>
                    <td style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem' }}>{user.joined}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ flex: 1, maxWidth: 60, height: 4, background: 'var(--bg-4)', borderRadius: 2, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${user.score}%`, background: user.score >= 80 ? 'var(--green)' : user.score >= 65 ? 'var(--amber)' : 'var(--rose)', borderRadius: 2 }} />
                        </div>
                        <span style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', color: 'var(--text-3)', minWidth: 24 }}>{user.score}</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className={s.iconOnly} style={{ width: 28, height: 28, fontSize: '0.7rem' }} title="Edit">✎</button>
                        <button className={s.iconOnly} style={{ width: 28, height: 28, fontSize: '0.7rem', color: 'var(--rose)' }} title="Delete">✕</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>
            {filtered.length === 0 ? 'No results' : `${(currentPage-1)*rowsPerPage+1}–${Math.min(currentPage*rowsPerPage, filtered.length)} of ${filtered.length}`}
          </span>
          <div className={s.pagination}>
            <button className={s.pageBtn} disabled={currentPage===1} onClick={() => dispatch(setPage(currentPage-1))}>←</button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              const p = i + 1;
              return (
                <button key={p} className={`${s.pageBtn} ${currentPage===p ? s.pageBtnActive : ''}`} onClick={() => dispatch(setPage(p))}>{p}</button>
              );
            })}
            {totalPages > 7 && <span className={s.pageEllipsis}>…</span>}
            <button className={s.pageBtn} disabled={currentPage===totalPages || totalPages===0} onClick={() => dispatch(setPage(currentPage+1))}>→</button>
          </div>
        </div>
      </div>
    </div>
  );
}
