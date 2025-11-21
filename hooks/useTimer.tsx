'use client';
import { useEffect, useState } from 'react';

const useTimer = (seconds: number) => {
  const [timer, setTimer] = useState(seconds);
  const [start, setStart] = useState(false);

  const formattedTime = `${String(Math.floor(timer / 60)).padStart(2, '0')}:${String(
    timer % 60,
  ).padStart(2, '0')}`;

  const handleStart = () => {
    setStart(true);
  };

  const init = () => {
    setStart(false);
    setTimer(seconds);
  };

  useEffect(() => {
    if (!start) return;

    const timeout = setTimeout(() => {
      setTimer(timer - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [timer, start]);

  return {
    timer,
    formattedTime,
    timeout: timer === 0,
    handleStart,
    init,
  };
};

export default useTimer;
