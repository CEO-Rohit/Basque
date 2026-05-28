import React, { useState, useEffect } from 'react';
import styles from '../styles/waitlist.module.css';

const REASONS = [
  { id: 'FULLY_BOOKED', label: '🪑 Fully Booked' },
  { id: 'NO_SUITABLE_TABLE', label: '🚫 No Suitable Table' },
  { id: 'CAPACITY_ISSUE', label: '👥 Capacity Issue' },
  { id: 'TIMING_UNAVAILABLE', label: '🕐 Timing Unavailable' },
  { id: 'AREA_UNAVAILABLE', label: '🏗️ Area Unavailable' },
  { id: 'OPERATIONAL_HOLD', label: '⚠️ Operational Hold' },
  { id: 'EVENT_RESERVED', label: '📋 Event Reserved' },
  { id: 'OTHER', label: 'Other' }
];

export function DeclineDrawer({ isOpen, onClose, onConfirm, entry }) {
  const [selectedReason, setSelectedReason] = useState(null);
  const [customReason, setCustomReason] = useState('');
  const [offerAlternative, setOfferAlternative] = useState(false);
  const [callbackTime, setCallbackTime] = useState('');
  const [suggestedDate, setSuggestedDate] = useState('');
  const [personalNote, setPersonalNote] = useState('');
  const [notificationMethods, setNotificationMethods] = useState(['WHATSAPP']);
  const [isRendered, setIsRendered] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsAnimatingOut(false);
      // Reset state
      setSelectedReason(null);
      setCustomReason('');
      setOfferAlternative(false);
      setCallbackTime('');
      setSuggestedDate('');
      setPersonalNote('');
      setNotificationMethods(['WHATSAPP']);
    } else if (isRendered) {
      setIsAnimatingOut(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isRendered]);

  if (!isRendered || !entry) return null;

  const handleConfirm = () => {
    onConfirm({
      reason: selectedReason,
      custom_note: customReason,
      alternative_offered: offerAlternative ? suggestedDate : '',
      notification_method: notificationMethods
    });
  };

  const toggleNotification = (method) => {
    setNotificationMethods(prev => 
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  return (
    <>
      <div className={styles['decline-scrim']} onClick={onClose} />
      <div className={`${styles['decline-drawer']} ${isAnimatingOut ? styles['decline-drawer-anim-exit'] : styles['decline-drawer-anim-enter']}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 className={styles['decline-header-title']}>
              <span style={{ color: 'var(--basque-amber)', marginRight: '8px' }}>◆</span>
              DECLINE GUEST
            </h3>
            <div className={styles['decline-guest-summary']}>
              {entry.guest_name} · Party of {entry.party_size}
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>
        
        <div style={{ height: '1px', background: 'var(--basque-amber)', marginBottom: '1.5rem', opacity: 0.3 }}></div>

        <div style={{ flex: 1, overflowY: 'auto', paddingRight: '1rem' }}>
          {/* Section A */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontFamily: 'var(--font-label)', fontSize: '10px', color: 'var(--basque-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>REASON FOR DECLINE</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {REASONS.map(r => (
                <button
                  key={r.id}
                  className={`${styles['reason-chip']} ${selectedReason === r.id ? styles.selected : ''}`}
                  onClick={() => setSelectedReason(r.id)}
                >
                  {r.label}
                </button>
              ))}
            </div>
            {selectedReason === 'OTHER' && (
              <textarea
                className={styles['custom-reason-input']}
                placeholder="Enter custom reason..."
                rows="2"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
              />
            )}
          </div>

          {/* Section B */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ fontFamily: 'var(--font-label)', fontSize: '10px', color: 'var(--basque-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>OFFER AN ALTERNATIVE</div>
              <label className={styles.switchLabel} onClick={() => setOfferAlternative(!offerAlternative)}>
                <span style={{ fontSize: '12px', marginRight: '8px', color: offerAlternative ? 'var(--basque-amber)' : 'var(--basque-text-muted)' }}>{offerAlternative ? 'ON' : 'OFF'}</span>
                <div className={`${styles.switchTrack} ${offerAlternative ? styles.active : ''}`}>
                  <div className={styles.switchThumb} />
                </div>
              </label>
            </div>
            {offerAlternative && (
              <div style={{ animation: 'drawerSlideUp 300ms ease', background: 'var(--basque-white)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--basque-border)' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '12px', marginBottom: '4px' }}>📞 Suggest a callback time:</div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input className={styles.formInput} type="time" value={callbackTime} onChange={e => setCallbackTime(e.target.value)} style={{ padding: '4px 8px', fontSize: '12px' }} />
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '12px', marginBottom: '4px' }}>📅 Recommend a different date/time:</div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['Tomorrow Evening', 'This Weekend', 'Next Week'].map(d => (
                      <button key={d} className={`${styles.sourceBtn} ${suggestedDate === d ? styles.active : ''}`} onClick={() => setSuggestedDate(d)}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', marginBottom: '4px' }}>✏️ Personal note (sent with decline)</div>
                  <textarea className={styles.formInput} rows="2" style={{ padding: '8px', fontSize: '12px', resize: 'none' }} maxLength="120" value={personalNote} onChange={e => setPersonalNote(e.target.value)} />
                  <div style={{ textAlign: 'right', fontSize: '10px', color: 'var(--basque-text-muted)' }}>{personalNote.length} / 120</div>
                </div>
              </div>
            )}
          </div>

          {/* Section C */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontFamily: 'var(--font-label)', fontSize: '10px', color: 'var(--basque-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>NOTIFY GUEST VIA</div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
              {[
                { id: 'WHATSAPP', label: '💬 WhatsApp' },
                { id: 'SMS', label: '📱 SMS' },
                { id: 'CALL', label: '📞 Call Reminder' }
              ].map(m => (
                <button
                  key={m.id}
                  className={`${styles.sourceBtn} ${notificationMethods.includes(m.id) ? styles.active : ''}`}
                  onClick={() => toggleNotification(m.id)}
                  style={{ backgroundColor: notificationMethods.includes(m.id) ? 'var(--basque-amber)' : 'var(--basque-white)', borderColor: notificationMethods.includes(m.id) ? 'var(--basque-amber)' : 'var(--basque-border)' }}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div style={{ fontStyle: 'italic', fontSize: '11px', color: 'var(--basque-text-muted)' }}>Notification will be sent manually until WABA integration is live.</div>
          </div>
        </div>

        {/* Section D */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--basque-border)' }}>
          <button style={{ background: 'transparent', border: 'none', color: 'var(--basque-text-muted)', fontFamily: 'var(--font-label)', fontSize: '11px', cursor: 'pointer' }} onClick={onClose}>Cancel</button>
          <button className={styles['btn-confirm-decline']} disabled={!selectedReason} onClick={handleConfirm}>CONFIRM DECLINE</button>
        </div>
      </div>
    </>
  );
}
