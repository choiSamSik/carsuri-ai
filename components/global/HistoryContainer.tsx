'use client';

import { useHistoryStore } from '@/store/history.state';
import React, { useEffect } from 'react';

const HistoryContainer: React.FC = () => {
  const { pop } = useHistoryStore();

  useEffect(() => {
    const removeHashFromUrl = () => {
      const currentUrl = window.location.href;

      if (currentUrl.includes('#')) {
        const cleanUrl = currentUrl.split('#')[0];
        window.history.replaceState(null, '', cleanUrl);
      }
    };

    removeHashFromUrl();
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', pop);

    return () => {
      window.removeEventListener('popstate', pop);
    };
  }, []);

  return null;
};

export default HistoryContainer;
