import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import styles from '../styles/waitlist.module.css';

export const AddWalkInDrawer = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    guest_name: '',
    party_size: 2,
    phone: '',
    source: 'WALK_IN',
    section_preference: '',
    is_vip: false,
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.guest_name) return;
    onSubmit(formData);
    onClose();
    // Reset
    setFormData({
      guest_name: '', party_size: 2, phone: '', source: 'WALK_IN', section_preference: '', is_vip: false, notes: ''
    });
  };

  return (
    <div className={styles.drawerOverlay} onClick={onClose}>
      <motion.div 
        className={styles.drawerContent}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.drawerHeader}>
          <h2>New Walk-In Guest</h2>
          <button className={styles.closeBtn} onClick={onClose}><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>GUEST NAME</label>
            <input 
              type="text" 
              className={styles.formInput} 
              placeholder="e.g. Arjun Mehta"
              value={formData.guest_name}
              onChange={e => setFormData({...formData, guest_name: e.target.value})}
              autoFocus
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>PARTY SIZE</label>
            <div className={styles.paxStepper}>
              <button type="button" className={styles.paxBtn} onClick={() => setFormData(f => ({...f, party_size: Math.max(1, f.party_size - 1)}))}>-</button>
              <div className={styles.paxDisplay}>{formData.party_size}</div>
              <button type="button" className={styles.paxBtn} onClick={() => setFormData(f => ({...f, party_size: Math.min(12, f.party_size + 1)}))}>+</button>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>PHONE NUMBER</label>
            <input 
              type="tel" 
              className={styles.formInput} 
              placeholder="+91"
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>SOURCE</label>
            <div className={styles.sourceToggle}>
              {['WALK_IN', 'HOST_STAND', 'PHONE', 'WEBSITE'].map(src => (
                <button 
                  key={src}
                  type="button" 
                  className={`${styles.sourceBtn} ${formData.source === src ? styles.active : ''}`}
                  onClick={() => setFormData({...formData, source: src})}
                >
                  {src.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>SECTION PREFERENCE (OPTIONAL)</label>
            <select 
              className={styles.formInput}
              value={formData.section_preference}
              onChange={e => setFormData({...formData, section_preference: e.target.value})}
            >
              <option value="">No Preference</option>
              <option value="INDOOR">Indoor</option>
              <option value="TERRACE">Terrace</option>
              <option value="GARDEN">Garden</option>
              <option value="BAR">Bar</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.switchLabel}>
              <span className={styles.formLabel} style={{ marginBottom: 0 }}>VIP STATUS</span>
              <div 
                className={`${styles.switchTrack} ${formData.is_vip ? styles.active : ''}`}
                onClick={() => setFormData(f => ({...f, is_vip: !f.is_vip}))}
              >
                <div className={styles.switchThumb}></div>
              </div>
            </label>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>SPECIAL NOTES</label>
            <textarea 
              className={styles.formInput} 
              rows="3"
              placeholder="Allergies, high chair, special occasion..."
              value={formData.notes}
              onChange={e => setFormData({...formData, notes: e.target.value})}
            ></textarea>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
            <button type="submit" className={styles.primaryBtn} style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
              ADD TO QUEUE
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
