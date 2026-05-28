import React from 'react';
import styles from '../styles/waitlist.module.css';

export const EmptyState = () => {
  return (
    <div className={styles.emptyState}>
      <p>The evening queue is clear.</p>
      <div className={styles.ornament} style={{ width: '200px' }}>
        <div className={styles.ornamentLine}></div>
        <div className={styles.ornamentDiamond}>◆</div>
        <div className={styles.ornamentLine}></div>
      </div>
      <span className={styles.emptySubtext}>Walk-in guests will appear here in real time.</span>
    </div>
  );
};
