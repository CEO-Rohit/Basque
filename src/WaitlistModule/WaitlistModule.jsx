import React, { useState, useMemo, useCallback } from 'react';
import { QueueHeader } from './components/QueueHeader';
import { WaitlistList } from './components/WaitlistList';
import { QueueStats } from './components/QueueStats';
import { SmartMatcher } from './components/SmartMatcher';
import { AddWalkInDrawer } from './components/AddWalkInDrawer';
import { ToastStack } from './components/ToastStack';
import { EmptyState } from './components/EmptyState';
import { DeclineDrawer } from './components/DeclineDrawer';
import { DeclinedLogPanel } from './components/DeclinedLogPanel';
import { CapacityWarningBanner } from './components/CapacityWarningBanner';
import { DeclineAnalyticsWidget } from './components/DeclineAnalyticsWidget';
import { useWaitlistSimulator } from './hooks/useWaitlistSimulator';
import { useDeclineFlow } from './hooks/useDeclineFlow';
import { mockWaitlist } from './data/mockWaitlist';
import styles from './styles/waitlist.module.css';

export default function WaitlistModule() {
  const [toasts, setToasts] = useState([]);
  const [sortBy, setSortBy] = useState('priority');
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [isAddWalkInOpen, setIsAddWalkInOpen] = useState(false);

  const addToast = useCallback((toast) => {
    const id = Date.now();
    setToasts(current => [...current, { ...toast, id }]);
    setTimeout(() => {
      setToasts(current => current.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const {
    waitlist,
    reorderList,
    addWalkIn,
    updateEntry,
    removeEntry
  } = useWaitlistSimulator(mockWaitlist, addToast);

  const {
    isDrawerOpen: isDeclineDrawerOpen,
    targetEntry,
    openDeclineDrawer,
    closeDeclineDrawer,
    executeDecline,
    flashingCardId,
    exitingCardId,
    declinedLog,
    isDeclinedLogOpen,
    setIsDeclinedLogOpen
  } = useDeclineFlow(removeEntry, addToast);

  const sortedWaitlist = useMemo(() => {
    const list = [...waitlist];
    if (sortBy === 'wait') {
      return list.sort((a, b) => new Date(a.wait_start) - new Date(b.wait_start));
    }
    if (sortBy === 'size') {
      return list.sort((a, b) => b.party_size - a.party_size);
    }
    return list.sort((a, b) => a.priority - b.priority);
  }, [waitlist, sortBy]);

  const handleNotify = (entry) => {
    updateEntry(entry.id, { status: 'NOTIFIED' });
    addToast({
      type: 'notified',
      message: `WhatsApp sent to ${entry.guest_name}`
    });
  };

  const handleAssignTable = (tableId) => {
    if (!selectedEntry) return;
    removeEntry(selectedEntry.id);
    setSelectedEntry(null);
    addToast({
      type: 'seated',
      message: `Table ${tableId} seated — ${selectedEntry.guest_name} (${selectedEntry.party_size})`
    });
  };

  return (
    <div className={styles.moduleContainer}>
      <ToastStack toasts={toasts} />
      
      {/* LEFT COLUMN */}
      <div className={styles.queuePanel}>
        <QueueHeader 
          waitlistCount={waitlist.length} 
          onAddWalkIn={() => setIsAddWalkInOpen(true)}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onViewDeclined={() => setIsDeclinedLogOpen(true)}
          declinedCount={declinedLog.length}
        />
        
        {waitlist.length > 8 && <CapacityWarningBanner />}

        {waitlist.length === 0 ? (
          <EmptyState />
        ) : (
          <WaitlistList 
            items={sortedWaitlist}
            onReorder={reorderList}
            onSelect={(entry) => setSelectedEntry(entry)}
            onNotify={handleNotify}
            onDecline={openDeclineDrawer}
            flashingCardId={flashingCardId}
            exitingCardId={exitingCardId}
          />
        )}
      </div>

      {/* RIGHT COLUMN */}
      <div className={styles.smartPanel}>
        <QueueStats waitlist={waitlist} />
        <SmartMatcher 
          selectedEntry={selectedEntry} 
          onAssign={handleAssignTable}
          onCancel={() => setSelectedEntry(null)}
        />
        {declinedLog.length >= 3 && (
          <DeclineAnalyticsWidget logs={declinedLog} />
        )}
      </div>

      <AddWalkInDrawer 
        isOpen={isAddWalkInOpen} 
        onClose={() => setIsAddWalkInOpen(false)} 
        onSubmit={(data) => {
          addWalkIn(data);
          addToast({
            type: 'table_ready',
            message: `Added ${data.guest_name} to queue`
          });
        }}
      />

      <DeclineDrawer 
        isOpen={isDeclineDrawerOpen} 
        onClose={closeDeclineDrawer} 
        onConfirm={executeDecline} 
        entry={targetEntry} 
      />

      <DeclinedLogPanel 
        isOpen={isDeclinedLogOpen} 
        onClose={() => setIsDeclinedLogOpen(false)} 
        logs={declinedLog} 
      />
    </div>
  );
}
