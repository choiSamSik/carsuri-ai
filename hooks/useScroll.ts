import { useState, useEffect } from 'react';

interface Props {
  id?: string;
}

const useScroll = ({ id }: Props = {}) => {
  const [scroll, setScroll] = useState({
    x : 0,
    y : 0
  });
  useEffect(() => {
    const handleScroll = () => {
      if (id) {
        const element = document.getElementById(id);
        if (element) {
          setScroll({
            x : element.scrollLeft,
            y : element.scrollTop
          });
        }
      } else {
        setScroll({
          x : window.scrollX,
          y : window.scrollY
        });
      }
    };

    if (id) {
      const element = document.getElementById(id);
      if (element) {
        element.addEventListener('scroll', handleScroll);
      }
    } else {
      window.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (id) {
        const element = document.getElementById(id);
        if (element) {
          element.removeEventListener('scroll', handleScroll);
        }
      } else {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [id]);

  return scroll;
};

export default useScroll;
