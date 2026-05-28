import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { formatDistanceToNowStrict, differenceInMinutes } from 'date-fns';
import { Crown, MoreHorizontal, User } from 'lucide-react';
import styles from '../styles/waitlist.module.css';

export const WaitlistCard = ({ entry, onSelect, onNotify, onDecline, isFlashing, isExiting }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: entry.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : (isExiting ? 0 : 1),
    zIndex: isDragging ? 2 : 1,
    animation: isFlashing ? 'declineFlash 200ms ease' : (isExiting ? 'cardDeclineExit 400ms forwards' : 'none'),
  };

  const waitStart = new Date(entry.wait_start);
  const minutesWaited = differenceInMinutes(new Date(), waitStart);
  
  let timeClass = styles.timeCalm;
  if (minutesWaited >= 30) timeClass = styles.timeUrgent;
  else if (minutesWaited >= 15) timeClass = styles.timeAttention;

  const timeString = formatDistanceToNowStrict(waitStart);

  const getStatusColor = () => {
    switch (entry.status) {
      case 'WAITING': return 'var(--basque-amber)';
      case 'NOTIFIED': return 'var(--basque-teal)';
      case 'SEATED': return 'var(--basque-text-muted)';
      default: return 'var(--basque-border)';
    }
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className={styles.waitlistCard}
      onClick={() => onSelect(entry)}
    >
      <div 
        className={`${styles.cardStripe} ${entry.status === 'WAITING' ? styles.amber : ''}`} 
        style={{ backgroundColor: getStatusColor() }} 
      />
      
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <div className={styles.cardLeftInfo}>
            <div className={styles.queuePosition}>
              {entry.priority.toString().padStart(2, '0')}
            </div>
            
            <div className={styles.guestInfo}>
              <h3>
                {entry.guest_name}
                {entry.is_vip && <Crown size={18} color="var(--basque-amber)" />}
              </h3>
              
              <div className={styles.partyIcons}>
                {Array.from({ length: Math.min(entry.party_size, 5) }).map((_, i) => (
                  <User key={i} size={14} />
                ))}
                {entry.party_size > 5 && <span style={{ fontSize: '11px', marginLeft: '4px' }}>+{entry.party_size - 5}</span>}
              </div>
              
              <div className={`${styles.sourceBadge} ${styles[entry.source]}`}>
                {entry.source.replace('_', ' ')}
              </div>
            </div>
          </div>

          <div className={styles.waitTimes}>
            <div className={`${styles.liveTime} ${timeClass}`}>
              ⏱ {timeString} waiting
            </div>
            <div className={styles.estTime}>
              Est. ~{entry.estimated_wait} min remaining
            </div>
          </div>
        </div>

        {entry.notes && (
          <div className={styles.notesPreview}>
            "{entry.notes}"
          </div>
        )}

        <div className={styles.cardActions}>
          <button 
            className={`${styles.actionBtn} ${styles.btnSeat}`}
            onClick={(e) => { e.stopPropagation(); onSelect(entry); }}
          >
            Seat Now
          </button>
          <button 
            className={`${styles.actionBtn} ${styles.btnNotify}`}
            onClick={(e) => { e.stopPropagation(); onNotify(entry); }}
          >
            Notify
          </button>
          <button 
            className={styles['btn-decline']}
            onClick={(e) => { e.stopPropagation(); onDecline(entry); }}
          >
            Decline
          </button>
          <button className={styles.btnMenu} onClick={(e) => e.stopPropagation()}>
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
