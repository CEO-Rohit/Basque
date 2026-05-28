import { useState, useMemo } from 'react';

const mockTables = [
  { id: 'T1', section: 'INDOOR', capacity: 2, status: 'OCCUPIED', freeIn: 10 },
  { id: 'T2', section: 'INDOOR', capacity: 4, status: 'AVAILABLE', freeIn: 0 },
  { id: 'T3', section: 'TERRACE', capacity: 4, status: 'OCCUPIED', freeIn: 5 },
  { id: 'T4', section: 'TERRACE', capacity: 2, status: 'AVAILABLE', freeIn: 0 },
  { id: 'T5', section: 'GARDEN', capacity: 6, status: 'OCCUPIED', freeIn: 15 },
  { id: 'T6', section: 'BAR', capacity: 2, status: 'AVAILABLE', freeIn: 0 },
];

export const useSmartMatch = (selectedEntry) => {
  const suggestions = useMemo(() => {
    if (!selectedEntry) return [];

    const matches = mockTables.map(table => {
      let score = 100;
      const reasons = [];

      // Capacity check
      if (table.capacity < selectedEntry.party_size) {
        score -= 100; // Too small
      } else if (table.capacity === selectedEntry.party_size) {
        reasons.push('✓ Right size');
      } else if (table.capacity - selectedEntry.party_size <= 2) {
        score -= 10; 
        reasons.push('✓ Size acceptable');
      } else {
        score -= 30; // Wasting seats
      }

      // Preference check
      if (selectedEntry.section_preference) {
        if (table.section === selectedEntry.section_preference) {
          reasons.push(`✓ ${table.section} (preferred)`);
          score += 20;
        } else {
          score -= 10;
        }
      }

      // Timing check
      if (table.status === 'AVAILABLE') {
        reasons.push('✓ Currently available');
        score += 30;
      } else {
        score -= table.freeIn * 2; // Subtract points for waiting time
      }

      return { ...table, score, reasons };
    });

    return matches
      .filter(m => m.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3); // Top 3

  }, [selectedEntry]);

  return suggestions;
};
