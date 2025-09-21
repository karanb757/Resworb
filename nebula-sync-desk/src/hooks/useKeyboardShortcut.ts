import { useEffect } from 'react';

interface UseKeyboardShortcutProps {
  key: string;
  modifiers?: {
    ctrl?: boolean;
    alt?: boolean;
    shift?: boolean;
    meta?: boolean;
  };
  callback: () => void;
  enabled?: boolean;
}

export const useKeyboardShortcut = ({
  key,
  modifiers = {},
  callback,
  enabled = true
}: UseKeyboardShortcutProps) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const { ctrl = false, alt = false, shift = false, meta = false } = modifiers;
      
      const isModifierMatch = 
        event.ctrlKey === ctrl &&
        event.altKey === alt &&
        event.shiftKey === shift &&
        event.metaKey === meta;
      
      const isKeyMatch = event.key.toLowerCase() === key.toLowerCase();
      
      if (isModifierMatch && isKeyMatch) {
        event.preventDefault();
        callback();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [key, modifiers, callback, enabled]);
};