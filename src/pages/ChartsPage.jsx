import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  PieChart, Pie, Cell, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import s from './Pages.module.css';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const lineData = MONTHS.map((m, i) => ({
  month: m,
  revenue:  Math.round(32000 + Math.sin(i * 0.8) * 14000 + i * 1800),
  expenses: Math.round(20000 + Math.cos(i * 0.6) * 8000  + i * 400),
}));

const barData = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => ({
  day: d,
  sessions: Math.round(Math.random() * 400 + 200),
  conversions: Math.round(Math.random() * 80 + 20),
}));

const areaData = MONTHS.slice(0, 8).map((m, i) => ({
  month: m,
  users: Math.round(3000 + i * 600 + Math.random() * 400),
  returning: Math.round(1200 + i * 200 + Math.random() * 200),
}));

const pieData = [
  { name: 'Organic', value: 38, color: '#6366f1' },
  { name: 'Referral', value: 24, color: '#22d3ee' },
  { name: 'Social', value: 21, color: '#f59e0b' },
  { name: 'Direct', value: 17, color: '#10b981' },
];

const radialData = [
  { name: 'Revenue',   value: 87, fill: '#6366f1' },
  { name: 'Leads',     value: 62, fill: '#22d3ee' },
  { name: 'Retention', value: 74, fill: '#10b981' },
  { name: 'NPS',       value: 91, fill: '#f59e0b' },
];

const TOOLTIP_STYLE = {
  backgroundColor: 'var(--bg-3)',
  border: '1px solid var(--border-2)',
  borderRadius: 8,
  fontSize: '0.75rem',
  fontFamily: 'var(--mono)',
  color: 'var(--text)',
};

function ChartCard({ title, badge, children }) {
  return (
    <div className={s.card}>
      <div className={s.cardHead}>
        <span className={s.cardTitle}>{title}</span>
        {badge && <span className={`badge badge-${badge.color}`}>{badge.label}</span>}
      </div>
      <div className={s.cardBody} style={{ padding: '20px 16px', flexDirection: 'column', minHeight: 280 }}>
        {children}
      </div>
    </div>
  );
}

export default function ChartsPage() {
  const [lineMetric, setLineMetric] = useState('both');

  return (
    <div className={s.page}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Charts</h1>
          <p className={s.pageDesc}>Recharts-powered data visualisations — line, bar, area, pie, and radial. Chart toggles use <code>useState</code>. All charts are fully responsive.</p>
        </div>
        <div className={s.pageMeta}>
          <span className="badge badge-indigo">5 charts</span>
          <span className="badge badge-teal">Recharts</span>
          <span className="badge badge-amber">useState</span>
        </div>
      </div>

      <div className={s.grid}>

        {/* Line Chart */}
        <ChartCard title="Revenue vs Expenses" badge={{ label: 'Line', color: 'indigo' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {['both','revenue','expenses'].map(m => (
              <button key={m} className={`${s.btn} ${s['btn-sm']} ${lineMetric === m ? s['btn-primary'] : s['btn-ghost']}`} onClick={() => setLineMetric(m)}>
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--mono)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--mono)' }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`$${v.toLocaleString()}`, '']} />
              {(lineMetric === 'both' || lineMetric === 'revenue') && <Line type="monotone" dataKey="revenue"  stroke="#6366f1" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />}
              {(lineMetric === 'both' || lineMetric === 'expenses') && <Line type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />}
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Bar Chart */}
        <ChartCard title="Weekly Sessions" badge={{ label: 'Bar', color: 'teal' }}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--mono)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--mono)' }} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: '0.7rem', fontFamily: 'var(--mono)' }} />
              <Bar dataKey="sessions"    fill="#6366f1" radius={[3,3,0,0]} />
              <Bar dataKey="conversions" fill="#22d3ee" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Area Chart */}
        <ChartCard title="User Growth" badge={{ label: 'Area', color: 'green' }}>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={areaData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gRet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#22d3ee" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--mono)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-3)', fontFamily: 'var(--mono)' }} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Legend wrapperStyle={{ fontSize: '0.7rem', fontFamily: 'var(--mono)' }} />
              <Area type="monotone" dataKey="users"     stroke="#6366f1" strokeWidth={2} fill="url(#gUsers)" />
              <Area type="monotone" dataKey="returning" stroke="#22d3ee" strokeWidth={2} fill="url(#gRet)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Pie/Donut */}
        <ChartCard title="Traffic Sources" badge={{ label: 'Donut', color: 'amber' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                  {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`${v}%`, '']} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {pieData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-2)' }}>{d.name}</span>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--text-3)', marginLeft: 'auto' }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        {/* Radial Bar */}
        <ChartCard title="KPI Gauges" badge={{ label: 'Radial', color: 'rose' }}>
          <ResponsiveContainer width="100%" height={220}>
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" barSize={12} data={radialData}>
              <RadialBar background={{ fill: 'var(--bg-3)' }} dataKey="value" cornerRadius={6} />
              <Tooltip contentStyle={TOOLTIP_STYLE} formatter={v => [`${v}%`, '']} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: '0.7rem', fontFamily: 'var(--mono)' }} />
            </RadialBarChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}
