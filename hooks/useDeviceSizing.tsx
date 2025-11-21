import { useEffect, useState } from "react";

export interface IDeviceSizing {
  width: number,
  height: number
}

const useDeviceSizing = () => {
  const [size, setSize] = useState<IDeviceSizing>({
    width: 0,
    height: 0,
  });
  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    setSize({
      width: window.innerWidth,
      height: window.innerHeight
    });

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return size;
};

export default useDeviceSizing
