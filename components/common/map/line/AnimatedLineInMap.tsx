// AnimatedLineInMap.tsx (완전 수정)
import { useEffect, useRef } from 'react';
import { CustomOverlayMap } from 'react-kakao-maps-sdk';

interface AnimatedLineInMapProps {
  start: { lat: number; lng: number };
  end: { lat: number; lng: number };
  map: any;
}

const AnimatedLineInMap = ({ start, end, map }: AnimatedLineInMapProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const offsetRef = useRef(0);

  useEffect(() => {
    if (!map || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const projection = map.getProjection();
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const startLatLng = new window.kakao.maps.LatLng(start.lat, start.lng);
      const endLatLng = new window.kakao.maps.LatLng(end.lat, end.lng);
      
      const startPoint = projection.containerPointFromCoords(startLatLng);
      const endPoint = projection.containerPointFromCoords(endLatLng);

      //  두 점 사이 거리 계산
      const dx = endPoint.x - startPoint.x;
      const dy = endPoint.y - startPoint.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      //  Canvas 크기를 거리에 맞춰 동적으로 설정 (여유 공간 추가)
      const canvasSize = Math.max(distance * 2 + 200, 1000);
      canvas.width = canvasSize;
      canvas.height = canvasSize;

      //  Canvas 중심점
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      //  중간점 기준으로 좌표 변환
      const midX = (startPoint.x + endPoint.x) / 2;
      const midY = (startPoint.y + endPoint.y) / 2;

      const x1 = centerX + (startPoint.x - midX);
      const y1 = centerY + (startPoint.y - midY);
      const x2 = centerX + (endPoint.x - midX);
      const y2 = centerY + (endPoint.y - midY);

      ctx.strokeStyle = 'rgba(162, 25, 31, 1)';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.setLineDash([12, 8]);
      ctx.lineDashOffset = -offsetRef.current;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      offsetRef.current = (offsetRef.current + 1) % 20;

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [start, end, map]);

  return (
    <CustomOverlayMap 
      position={{ lat: (start.lat + end.lat) / 2, lng: (start.lng + end.lng) / 2 }} 
      zIndex={10}
    >
      <canvas
        ref={canvasRef}
        
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />
    </CustomOverlayMap>
  );
};

export default AnimatedLineInMap;