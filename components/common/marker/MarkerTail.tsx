// MarkerTail.tsx
interface MarkerTailProps {
  borderColor?: string;
  backgroundColor?: string;
  size?: number;
  shadowColor?: string;
  shadowBlur?: number;
  shadowOffsetX?: number;
  shadowOffsetY?: number;
  top?: string;
  borderWidth?: number; 
}

const MarkerTail: React.FC<MarkerTailProps> = ({
  borderColor = '#d1d5db',
  backgroundColor = '#ffffff',
  size = 8,
  shadowColor = 'rgba(0, 0, 0, 0.15)',
  shadowBlur = 4,
  shadowOffsetX = 0,
  shadowOffsetY = 2,
  top = 'calc(100% - 0px)',
  borderWidth = 1 // 기본값 1px
}) => {
  const filterId = `shadow-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <div
      style={{
        position: 'absolute',
        right: `calc(50% - ${size}px)`,
        top: top,
        width: size * 2,
        height: size + shadowBlur + shadowOffsetY,
        zIndex: 10
      }}
    >
      <svg
        width={size * 2}
        height={size + shadowBlur + shadowOffsetY}
        viewBox={`0 0 ${size * 2} ${size + shadowBlur + shadowOffsetY}`}
        style={{ display: 'block' }}
      >
        <defs>
          <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow 
              dx={shadowOffsetX} 
              dy={shadowOffsetY} 
              stdDeviation={shadowBlur / 2}
              floodColor={shadowColor}
            />
          </filter>
        </defs>
        
        <g filter={`url(#${filterId})`}>
          {/* 외곽선 */}
          <path
            d={`M 0 0 L ${size * 2} 0 L ${size} ${size} Z`}
            fill={borderColor}
          />
          {/* 내부 배경 - borderWidth만큼 안쪽으로 */}
          <path
            d={`M ${borderWidth} 0 L ${size * 2 - borderWidth} 0 L ${size} ${size - borderWidth} Z`}
            fill={backgroundColor}
          />
        </g>
      </svg>
    </div>
  );
};

export default MarkerTail;