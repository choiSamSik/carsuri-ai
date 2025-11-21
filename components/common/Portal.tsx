'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface PortalProps {
  children: React.ReactNode;
  wrapperId?: string;
  isModalOpen: boolean;
}

const Portal: React.FC<PortalProps> = ({ children, wrapperId = 'portal-root', isModalOpen }) => {
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let element = document.getElementById(wrapperId);
    let systemCreated = false;

    if (!element) {
      systemCreated = true;
      element = document.createElement('div');
      element.setAttribute('id', wrapperId);
      document.body.appendChild(element);
    }

    setPortalElement(element);

    const originalOverflow = document.body.style.overflow;

    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      if (systemCreated && element?.parentNode) {
        element.parentNode.removeChild(element);
      }
      document.body.style.overflow = originalOverflow;
    };
  }, [wrapperId]);

  if (!portalElement) return null;

  return createPortal(children, portalElement);
};

export default Portal;
