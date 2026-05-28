import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { WaitlistCard } from './WaitlistCard';
import styles from '../styles/waitlist.module.css';

export const WaitlistList = ({ items, onReorder, onSelect, onNotify, onDecline, flashingCardId, exitingCardId }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex(i => i.id === active.id);
      const newIndex = items.findIndex(i => i.id === over.id);
      
      const newItems = [...items];
      const [removed] = newItems.splice(oldIndex, 1);
      newItems.splice(newIndex, 0, removed);
      
      onReorder(newItems);
    }
  };

  return (
    <div className={styles.queueListWrapper}>
      <DndContext 
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext 
          items={items.map(i => i.id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map((entry) => (
            <WaitlistCard 
              key={entry.id} 
              entry={entry} 
              onSelect={onSelect}
              onNotify={onNotify}
              onDecline={onDecline}
              isFlashing={flashingCardId === entry.id}
              isExiting={exitingCardId === entry.id}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};
