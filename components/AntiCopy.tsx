'use client';

import { useEffect } from 'react';

export default function AntiCopy() {
  useEffect(() => {
    const handleCopy = (e: ClipboardEvent) => {
      // Prevent copying protected text
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
    };

    document.addEventListener('copy', handleCopy);
    return () => document.removeEventListener('copy', handleCopy);
  }, []);

  return null;
}
