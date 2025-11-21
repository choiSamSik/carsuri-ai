'use client';

import { authStore } from '@/store/auth.store';
import React, { type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const LayoutProvider: React.FC<Props> = ({ children }) => {
  const { login } = authStore();

  return (
    <React.Fragment>
      
        <div className="w-full h-full overflow-hidden">
          <div className={`h-full`}>
            {children}
          </div>
        </div>
      
    </React.Fragment>
  );
};

export default LayoutProvider;