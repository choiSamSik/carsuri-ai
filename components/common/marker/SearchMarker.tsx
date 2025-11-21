import React, { useEffect, useState } from 'react';
import { CustomOverlayMap } from 'react-kakao-maps-sdk';

const SearchMarker = ({ position }) => {
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setScale(prev => prev === 1 ? 1.3 : 1);
      setOpacity(prev => prev === 1 ? 0.4 : 1);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <CustomOverlayMap position={position} zIndex={999}>
      <div
        style={{
          position: 'relative',
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* 외곽 펄스 효과 */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 0, 0, 0.3)',
            transform: `translate(-50%, -50%) scale(${scale})`,
            opacity: opacity,
            transition: 'all 0.6s ease-in-out',
          }}
        />
        
        {/* 중간 원 */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: '#ff0000',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 2px 8px rgba(255, 0, 0, 0.5)',
          }}
        />
        
        {/* 중심 흰색 점 */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>
    </CustomOverlayMap>
  );
};

export default SearchMarker;