import { useState, useCallback } from 'react';
import { mockDeclinedLog } from '../data/mockDeclinedLog';

export function useDeclineFlow(removeEntry, addToast) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [targetEntry, setTargetEntry] = useState(null);
  const [declinedLog, setDeclinedLog] = useState(mockDeclinedLog);
  const [isDeclinedLogOpen, setIsDeclinedLogOpen] = useState(false);
  
  const [flashingCardId, setFlashingCardId] = useState(null);
  const [exitingCardId, setExitingCardId] = useState(null);

  const openDeclineDrawer = useCallback((entry) => {
    setTargetEntry(entry);
    setIsDrawerOpen(true);
  }, []);

  const closeDeclineDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    setTimeout(() => {
      setTargetEntry(null);
    }, 300); // Wait for exit animation
  }, []);

  const executeDecline = useCallback(async (declineData) => {
    if (!targetEntry) return;

    const entryId = targetEntry.id;
    const entry = targetEntry;

    // Step 1: Close drawer
    setIsDrawerOpen(false);
    
    // We use promises for delay
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    await delay(300);

    // Step 2: Flash card red
    setFlashingCardId(entryId);
    await delay(200);

    // Step 3: Trigger card exit animation
    setFlashingCardId(null);
    setExitingCardId(entryId);
    await delay(400);

    // Step 4: Remove from queue state
    removeEntry(entryId);
    setExitingCardId(null);

    // Step 5: Add to declined log
    const declinedEntry = {
      ...entry,
      ...declineData,
      declined_at: new Date().toISOString(),
      declined_by: { name: 'Current User', role: 'Manager' }
    };
    setDeclinedLog(prev => [declinedEntry, ...prev]);

    // Step 6: Fire toast notification
    addToast({
      type: 'wait_alert',
      message: `Declined — ${entry.guest_name} (${entry.party_size} pax) | Reason: ${declineData.reason}`
    });

    setTargetEntry(null);
  }, [targetEntry, removeEntry, addToast]);

  return {
    isDrawerOpen,
    targetEntry,
    openDeclineDrawer,
    closeDeclineDrawer,
    executeDecline,
    flashingCardId,
    exitingCardId,
    declinedLog,
    isDeclinedLogOpen,
    setIsDeclinedLogOpen
  };
}
