'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';

interface HorizontalScrollProps {
  children: React.ReactNode;
  className?: string;
}

const HorizontalScroll: React.FC<HorizontalScrollProps> = ({ children, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  }, []);

  const checkScrollPosition = useCallback(() => {
    if (!containerRef.current) return;

    const maxScrollLeft = containerRef.current.scrollWidth - containerRef.current.clientWidth;
    if (containerRef.current.scrollLeft >= maxScrollLeft) {
      setIsAtEnd(true);
    } else {
      setIsAtEnd(false);
    }
  }, []);

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!dragging || !containerRef.current) return;

      const x = e.pageX - containerRef.current.offsetLeft;
      const walk = (x - startX) * 1; // 스크롤 속도
      containerRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
      if (containerRef.current && containerRef.current.scrollLeft < 0) {
        containerRef.current.style.scrollBehavior = 'smooth';
        containerRef.current.scrollLeft = 0;
        containerRef.current.style.scrollBehavior = '';
      }
      checkScrollPosition();
    };

    if (dragging) {
      window.addEventListener('mousemove', handleGlobalMouseMove);
      window.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [dragging, startX, scrollLeft, checkScrollPosition]);

  const memoizedChildren = useMemo(() => {
    return children;
  }, [children]);

  return (
    <div
      ref={containerRef}
      className={clsx(
        'w-full flex flex-row overflow-visible items-center justify-start overflow-x-auto cursor-grab scroll-smooth [&>*]:grow-0 [&>*]:shrink-0 [&>*]:basis-auto ',
        dragging && 'cursor-grabbing',
        'select-none',
        'scrollbar-hide',
        className,
      )}
      onMouseDown={handleMouseDown}
    >
      {memoizedChildren}
    </div>
  );
};

export default HorizontalScroll;
