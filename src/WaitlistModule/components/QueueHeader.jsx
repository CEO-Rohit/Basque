import React from 'react';
import styles from '../styles/waitlist.module.css';

export const QueueHeader = ({ waitlistCount, onAddWalkIn, sortBy, setSortBy, onViewDeclined, declinedCount }) => {
  return (
    <div className={styles.queueHeader}>
      <div className={styles.queueTitleRow}>
        <h1 className={styles.pageTitle}>WAITLIST & QUEUE</h1>
        <button className={styles.primaryBtn} onClick={onAddWalkIn}>
          + Add Walk-In
        </button>
      </div>
      
      <div className={styles.ornament}>
        <div className={styles.ornamentLine}></div>
        <div className={styles.ornamentDiamond}>◆</div>
        <div className={styles.ornamentLine}></div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className={styles.liveBadge}>
            {waitlistCount} PARTIES WAITING
          </div>
          <button 
            style={{ 
              background: 'none', border: 'none', cursor: 'pointer', 
              fontFamily: 'var(--font-label)', fontSize: '11px', color: 'var(--basque-amber)', 
              textTransform: 'uppercase', letterSpacing: '0.05em' 
            }}
            onClick={onViewDeclined}
          >
            View Declined ({declinedCount}) ↗
          </button>
        </div>
        
        <div className={styles.sortControls}>
          <button 
            className={`${styles.sortChip} ${sortBy === 'wait' ? styles.active : ''}`}
            onClick={() => setSortBy('wait')}
          >
            Wait Time ↓
          </button>
          <button 
            className={`${styles.sortChip} ${sortBy === 'priority' ? styles.active : ''}`}
            onClick={() => setSortBy('priority')}
          >
            Priority
          </button>
          <button 
            className={`${styles.sortChip} ${sortBy === 'size' ? styles.active : ''}`}
            onClick={() => setSortBy('size')}
          >
            Party Size
          </button>
        </div>
      </div>
    </div>
  );
};
