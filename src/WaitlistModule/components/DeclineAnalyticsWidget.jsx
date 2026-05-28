import React, { useState } from 'react';
import styles from '../styles/waitlist.module.css';

const REASON_LABELS = {
  FULLY_BOOKED: 'Fully Booked',
  NO_SUITABLE_TABLE: 'No Suitable Table',
  CAPACITY_ISSUE: 'Capacity Issue',
  TIMING_UNAVAILABLE: 'Timing',
  AREA_UNAVAILABLE: 'Area Unavailable',
  OPERATIONAL_HOLD: 'Operational Hold',
  EVENT_RESERVED: 'Event Reserved',
  OTHER: 'Other'
};

export function DeclineAnalyticsWidget({ logs }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (logs.length < 3) return null;

  const counts = logs.reduce((acc, log) => {
    acc[log.reason] = (acc[log.reason] || 0) + 1;
    return acc;
  }, {});

  const maxCount = Math.max(...Object.values(counts));
  const sortedReasons = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    <div className={styles['decline-analytics-widget']}>
      <div 
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', marginBottom: isCollapsed ? 0 : '1rem' }}
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div style={{ fontFamily: 'var(--font-label)', fontSize: '10px', color: 'var(--basque-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          TONIGHT'S DECLINE REASONS
        </div>
        <div style={{ color: 'var(--basque-text-muted)', fontSize: '14px', transform: isCollapsed ? 'rotate(-90deg)' : 'none', transition: 'transform 0.2s' }}>
          ▾
        </div>
      </div>

      {!isCollapsed && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {sortedReasons.map(([reason, count], idx) => (
            <div key={reason} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '100px', fontSize: '11px', color: 'var(--basque-text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {REASON_LABELS[reason] || reason}
              </div>
              <div style={{ flex: 1, height: '8px', background: 'rgba(192, 64, 64, 0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  background: 'var(--basque-red)', 
                  opacity: 0.6, 
                  width: `${(count / maxCount) * 100}%`,
                  transformOrigin: 'left',
                  animation: `scaleX 400ms ease ${idx * 80}ms backwards`
                }} />
              </div>
              <div style={{ width: '16px', textAlign: 'right', fontFamily: 'var(--font-display)', fontWeight: 'bold', color: 'var(--basque-amber)', fontSize: '14px' }}>
                {count}
              </div>
            </div>
          ))}
        </div>
      )}
      <style>{`
        @keyframes scaleX {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
