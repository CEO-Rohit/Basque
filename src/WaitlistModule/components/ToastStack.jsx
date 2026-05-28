import React from 'react';
import styles from '../styles/waitlist.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, Info, GlassWater } from 'lucide-react';

export const ToastStack = ({ toasts }) => {
  return (
    <div className={styles.toastContainer}>
      <AnimatePresence>
        {toasts.map((toast) => {
          let icon = <Info className={styles.toastIcon} />;
          if (toast.type === 'table_ready') icon = <CheckCircle2 className={styles.toastIcon} />;
          if (toast.type === 'wait_alert') icon = <Clock className={styles.toastIcon} />;
          if (toast.type === 'notified') icon = <CheckCircle2 className={styles.toastIcon} />;
          if (toast.type === 'seated') icon = <GlassWater className={styles.toastIcon} />;

          return (
            <motion.div
              key={toast.id}
              className={`${styles.toast} ${styles[toast.type]}`}
              initial={{ opacity: 0, x: 50, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', bounce: 0.4, duration: 0.6 }}
            >
              {icon}
              <div className={styles.toastContent}>{toast.message}</div>
              <div className={styles.toastProgress} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
