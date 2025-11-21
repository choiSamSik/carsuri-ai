import { useState } from 'react';

export const useOpen = (init = false, onOpen: (() => void) | null = null) => {
  const [open, setOpen] = useState(init);

  const openMenu = () => {
    onOpen?.();
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  return {
    open,
    handleToggle,
    openMenu,
    closeMenu,
  };
};
