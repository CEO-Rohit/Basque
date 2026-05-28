import React from 'react';
import styles from '../styles/waitlist.module.css';

export const QueueStats = ({ waitlist }) => {
  const avgWait = waitlist.length 
    ? Math.round(waitlist.reduce((acc, curr) => acc + curr.estimated_wait, 0) / waitlist.length)
    : 0;

  return (
    <div className={styles.statsSection}>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{avgWait} MIN</div>
          <div className={styles.statLabel}>AVG WAIT</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>{waitlist.length}</div>
          <div className={styles.statLabel}>QUEUE DEPTH</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statValue}>~8 MIN</div>
          <div className={styles.statLabel}>NEXT AVAILABLE</div>
        </div>
      </div>
    </div>
  );
};
