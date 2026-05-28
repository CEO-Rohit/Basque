import React, { useState } from 'react';
import styles from '../styles/waitlist.module.css';

const REASONS = [
  { id: 'FULLY_BOOKED', label: 'Fully Booked' },
  { id: 'NO_SUITABLE_TABLE', label: 'No Table' },
  { id: 'CAPACITY_ISSUE', label: 'Capacity' },
  { id: 'TIMING_UNAVAILABLE', label: 'Timing' },
  { id: 'AREA_UNAVAILABLE', label: 'Area' },
  { id: 'OPERATIONAL_HOLD', label: 'Op Hold' },
  { id: 'EVENT_RESERVED', label: 'Event' },
  { id: 'OTHER', label: 'Other' }
];

function timeAgo(dateString) {
  const diff = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  const remainingMins = minutes % 60;
  return `${hours}h ${remainingMins}m ago`;
}

export function DeclinedLogPanel({ isOpen, onClose, logs }) {
  const [filter, setFilter] = useState('ALL');

  if (!isOpen) return null;

  const filteredLogs = filter === 'ALL' ? logs : logs.filter(log => log.reason === filter);

  return (
    <div className={styles.drawerOverlay}>
      <div className={styles['declined-log-panel']}>
        <div className={styles.drawerHeader}>
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>
              <span style={{ color: 'var(--basque-amber)', marginRight: '8px', fontSize: '14px' }}>◆</span>
              DECLINED LOG
            </h2>
            <div style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--basque-text-muted)' }}>
              Tonight's declines · {logs.length} entries
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        <div style={{ height: '1px', background: 'var(--basque-border)', marginBottom: '1rem' }} />

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <button 
            className={`${styles['reason-chip']} ${filter === 'ALL' ? styles.selected : ''}`} 
            style={{ padding: '4px 10px', fontSize: '10px' }}
            onClick={() => setFilter('ALL')}
          >
            All
          </button>
          {REASONS.map(r => (
            <button
              key={r.id}
              className={`${styles['reason-chip']} ${filter === r.id ? styles.selected : ''}`}
              style={{ padding: '4px 10px', fontSize: '10px' }}
              onClick={() => setFilter(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredLogs.map(log => (
            <div key={log.id} className={styles['declined-log-card']} style={{ animation: 'drawerSlideUp 300ms ease' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '16px', color: 'var(--basque-text-dark)' }}>
                  {log.guest_name} <span style={{ fontWeight: 400, color: 'var(--basque-text-muted)', fontSize: '14px' }}>Party of {log.party_size}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--basque-text-muted)' }}>{timeAgo(log.declined_at)}</div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div className={styles['declined-log-reason-pill']}>
                  ● {REASONS.find(r => r.id === log.reason)?.label || log.reason}
                </div>
                <div className={`${styles.sourceBadge} ${styles[log.source]}`}>{log.source.replace('_', '-')}</div>
              </div>

              {log.alternative_offered && (
                <div style={{ fontSize: '12px', fontStyle: 'italic', color: 'var(--basque-text-muted)', marginBottom: '8px' }}>
                  Alt: {log.alternative_offered} · {log.notification_method.join(', ')} suggested
                </div>
              )}

              <div style={{ height: '1px', background: 'var(--basque-border)', margin: '8px 0' }} />

              <div style={{ fontSize: '10px', color: 'var(--basque-text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                <span>Waited {log.wait_duration}m</span>
                <span>Declined by: {log.declined_by?.name || 'Manager'} ({log.declined_by?.role || 'Mgr'})</span>
              </div>
            </div>
          ))}
          {filteredLogs.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--basque-text-muted)', marginTop: '2rem', fontStyle: 'italic' }}>
              No declined entries match the filter.
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--basque-border)' }}>
          <button style={{ background: 'transparent', border: 'none', color: 'var(--basque-text-muted)', fontFamily: 'var(--font-label)', fontSize: '11px', cursor: 'pointer' }}>Export Log (CSV)</button>
          <button style={{ background: 'transparent', border: 'none', color: 'var(--basque-text-muted)', fontFamily: 'var(--font-label)', fontSize: '11px', cursor: 'pointer' }}>Clear Tonight's Log</button>
        </div>
      </div>
    </div>
  );
}
