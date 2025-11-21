'use client';

import { useRef } from 'react';
import ReactDOM from 'react-dom';

type DialogProps = {
  children: React.ReactNode;
  isopen: boolean;
  onClose?: () => void;
};

export default function Dialog({ children, isopen, onClose }: DialogProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  if (!isopen) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className="backdrop" ref={backdropRef}>
      {children}
    </div>,
    document.body,
  );
}
