import React from 'react';
import styles from '../styles/waitlist.module.css';

export function CapacityWarningBanner() {
  return (
    <div className={styles['capacity-warning']}>
      <span style={{ color: 'var(--basque-amber)', fontWeight: 'bold', marginRight: '8px' }}>⚠ HIGH DEMAND</span>
      · Consider declining parties above 4 pax <br/>
      <span style={{ color: 'var(--basque-text-muted)', marginLeft: '24px' }}>All sections near capacity · Est. next table: 25 min</span>
    </div>
  );
}
