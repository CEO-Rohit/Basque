import React from 'react';
import styles from '../styles/waitlist.module.css';
import { useSmartMatch } from '../hooks/useSmartMatch';
import { motion } from 'framer-motion';

export const SmartMatcher = ({ selectedEntry, onAssign, onCancel }) => {
  const suggestions = useSmartMatch(selectedEntry);

  if (!selectedEntry) {
    return (
      <div className={styles.matcherIdle}>
        <p className={styles.matcherIdleText}>
          Select a party from the queue to see smart table suggestions.
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      className={styles.matcherSection}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.matcherActiveHeader}>
        <h3>{selectedEntry.guest_name}</h3>
        <div className={styles.prefTags}>
          <span className={styles.prefTag}>👤 {selectedEntry.party_size} Guests</span>
          {selectedEntry.section_preference && (
            <span className={styles.prefTag}>📍 {selectedEntry.section_preference}</span>
          )}
        </div>
        {selectedEntry.notes && (
          <p className={styles.notesPreview}>"{selectedEntry.notes}"</p>
        )}
      </div>

      <div className={styles.suggestionsList}>
        {suggestions.map((table, idx) => (
          <div 
            key={table.id} 
            className={`${styles.suggestionCard} ${idx === 0 ? styles.bestMatch : ''}`}
          >
            {idx === 0 && <div className={styles.bestMatchBadge}>👑 BEST MATCH</div>}
            
            <div className={styles.tableInfo}>
              <h4 className={styles.tableId}>{table.id}</h4>
              <div className={styles.tableDetails}>
                {table.section} • {table.capacity} Seats • {table.status === 'AVAILABLE' ? 'Free' : `Free in ${table.freeIn}m`}
              </div>
            </div>

            <div className={styles.matchReasons}>
              {table.reasons.map((r, i) => (
                <span key={i} className={styles.reasonChip}>{r}</span>
              ))}
            </div>

            <button 
              className={styles.btnAssign}
              onClick={() => onAssign(table.id)}
            >
              Assign This Table
            </button>
          </div>
        ))}
        {suggestions.length === 0 && (
          <p className={styles.matcherIdleText}>No perfect matches found.</p>
        )}
      </div>
      <button 
        style={{ marginTop: '1rem', background: 'transparent', border: 'none', color: 'var(--basque-text-muted)', cursor: 'pointer', fontFamily: 'var(--font-label)', letterSpacing: '0.05em' }}
        onClick={onCancel}
      >
        Cancel Selection
      </button>
    </motion.div>
  );
};
