import { useState, useEffect, useRef } from 'react';

export const useWaitlistSimulator = (initialData, addToast, declineActions = {}) => {
  const [waitlist, setWaitlist] = useState(initialData);
  const alertedGuests = useRef(new Set());
  const autoDeclinedGuests = useRef(new Set());
  const { executeDecline, openDeclineDrawer } = declineActions;

  // 1. Tick timers & Wait Threshold Alerts
  useEffect(() => {
    const timer = setInterval(() => {
      setWaitlist(currentList => {
        // Check for wait thresholds
        currentList.forEach(entry => {
          if (entry.status === 'WAITING') {
            const minutesWaited = Math.floor((new Date() - new Date(entry.wait_start)) / 60000);
            if (minutesWaited >= 35 && !alertedGuests.current.has(entry.id)) {
              if (addToast) {
                addToast({ type: 'wait_alert', message: `${entry.guest_name} has waited ${minutesWaited} minutes` });
              }
              alertedGuests.current.add(entry.id);
            }
          }
        });
        return [...currentList]; // Force re-render to tick time
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [addToast]);

  // 2. Simulate incoming walk-ins & Table Ready Notifications
  useEffect(() => {
    const simulateIncoming = () => {
      const names = ['Amit Patel', 'Neha Reddy', 'Rahul Kapoor', 'Kiran Joshi', 'Sanya Iyer'];
      const newGuest = {
        id: `w${Date.now()}`,
        guest_name: names[Math.floor(Math.random() * names.length)],
        party_size: Math.floor(Math.random() * 4) + 1,
        source: 'WALK_IN',
        phone: '+919000000000',
        wait_start: new Date().toISOString(),
        estimated_wait: Math.floor(Math.random() * 30) + 10,
        status: 'WAITING',
        notes: '',
        priority: waitlist.length + 1,
        is_vip: Math.random() > 0.8,
        section_preference: 'INDOOR'
      };

      setWaitlist(current => {
        const nextId = current.length + 1;
        return [...current, { ...newGuest, priority: nextId }];
      });
      
      if (addToast) {
        addToast({ type: 'table_ready', message: `New walk-in: ${newGuest.guest_name} (${newGuest.party_size})` });
      }
    };

    const simulateTableReady = () => {
      const tables = ['T2', 'T4', 'T6', 'T8', 'T10'];
      const randomTable = tables[Math.floor(Math.random() * tables.length)];
      if (addToast) {
        addToast({ type: 'table_ready', message: `${randomTable} is now available — matches 2 parties in queue` });
      }
    };

    const incomingInterval = setInterval(() => {
      if (Math.random() > 0.5) simulateIncoming();
    }, 60000); // Check every 60s
    
    const tableInterval = setInterval(() => {
      if (Math.random() > 0.3) simulateTableReady();
    }, 120000); // Check every 120s
    
    return () => {
      clearInterval(incomingInterval);
      clearInterval(tableInterval);
    };
  }, [waitlist.length, addToast]);

  // 3. Reorder support
  const reorderList = (newList) => {
    // Update priorities
    const updated = newList.map((item, index) => ({
      ...item,
      priority: index + 1
    }));
    setWaitlist(updated);
  };

  const addWalkIn = (entry) => {
    setWaitlist(current => [
      ...current,
      {
        ...entry,
        id: `w${Date.now()}`,
        wait_start: new Date().toISOString(),
        estimated_wait: 20,
        status: 'WAITING',
        priority: current.length + 1
      }
    ]);
  };

  const updateEntry = (id, updates) => {
    setWaitlist(current => current.map(item => item.id === id ? { ...item, ...updates } : item));
  };
  
  const removeEntry = (id) => {
    setWaitlist(current => current.filter(item => item.id !== id));
  };

  return {
    waitlist,
    reorderList,
    addWalkIn,
    updateEntry,
    removeEntry
  };
};
