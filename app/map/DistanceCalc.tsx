import { CustomOverlayMap, Polyline } from 'react-kakao-maps-sdk';
import { useState, useImperativeHandle, forwardRef } from 'react';
import { format } from '@/util';
import { X } from 'lucide-react';

interface DistanceCalculatorProps {
  onDistanceChange?: (distance: number) => void;
  strokeColor?: string;
  strokeWeight?: number;
}

interface DistanceInfoProps {
  distance: number;
  onReset?: () => void;
}

const DistanceInfo = ({ distance, onReset }: DistanceInfoProps) => {
  return (
    <div 
      className="dotOverlay distanceInfo relative bottom-[10px] rounded-md bg-gray-80 p-2 flex items-center gap-2"
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        e.preventDefault();
      }}
    >
      <div className='text-body-md-strong text-[#fff]'>
        <span className="label">총거리</span>{" "}
        <span className="numbe text-yellow-30 font-extrabold">{format.formatDistance(distance)}</span>
      </div>
      {onReset && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            onReset();
          }}
          onMouseDown={(e) => {
            e.stopPropagation();
            e.preventDefault();
          }}
          className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-60 hover:bg-gray-70 transition-colors"
        >
          <X size={14} className="text-white" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
};

const DistanceCalc = forwardRef(({ 
  onDistanceChange,
  strokeColor = "#db4040",
  strokeWeight = 3
}: DistanceCalculatorProps, ref) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [clickLine, setClickLine] = useState<any>();
  const [paths, setPaths] = useState<{ lat: number; lng: number }[]>([]);
  const [distances, setDistances] = useState<number[]>([]);
  const [mousePosition, setMousePosition] = useState({ lat: 0, lng: 0 });
  const [moveLine, setMoveLine] = useState<any>();

  const resetDistance = () => {
    setIsDrawing(false);
    setPaths([]);
    setDistances([]);
    if (onDistanceChange) {
      onDistanceChange(0);
    }
  };

  // ref로 메서드 노출
  useImperativeHandle(ref, () => ({
    handleMapClick: (_map: any, mouseEvent: any) => {
      if (!isDrawing) {
        setDistances([]);
        setPaths([]);
      }

      const newPath = {
        lat: mouseEvent.latLng.getLat(),
        lng: mouseEvent.latLng.getLng(),
      };

      setPaths((prev) => [...prev, newPath]);

      if (clickLine && moveLine) {
        const newDistance = Math.round(clickLine.getLength() + moveLine.getLength());
        setDistances((prev) => [...prev, newDistance]);
        
        if (onDistanceChange) {
          onDistanceChange(newDistance);
        }
      }

      setIsDrawing(true);
    },

    handleMouseMove: (_map: any, mouseEvent: any) => {
      setMousePosition({
        lat: mouseEvent.latLng.getLat(),
        lng: mouseEvent.latLng.getLng(),
      });
    },

    handleRightClick: () => {
      setIsDrawing(false);
    },

    resetDistance
  }));

  return (
    <>
      <style>{`
        .dotOverlay:nth-of-type(n) {
          border: 0;
          box-shadow: 0px 1px 2px #888;
        }
        .dot {
          overflow: hidden;
          float: left;
          width: 12px;
          height: 12px;
          background: url('https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/mini_circle.png');
        }
        .dotOverlay .label {
          display: inline-block;
          width: 50px;
        }
        .distanceInfo {
          position: relative;
          top: 5px;
          left: 5px;
          list-style: none;
        }
      `}</style>

      <Polyline
        path={paths}
        strokeWeight={strokeWeight}
        strokeColor={strokeColor}
        strokeOpacity={1}
        strokeStyle="solid"
        onCreate={setClickLine}
        zIndex={900}
      />

      {paths.map((path, index) => (
        <CustomOverlayMap
          key={`dot-${path.lat},${path.lng}-${index}`}
          position={path}
          zIndex={1}
        >
          <span className="dot"></span>
        </CustomOverlayMap>
      ))}

      {paths.length > 1 &&
        distances.slice(1, distances.length).map((distance, index) => (
          <CustomOverlayMap
            key={`distance-${paths[index + 1].lat},${paths[index + 1].lng}-${index}`}
            position={paths[index + 1]}
            yAnchor={1}
            zIndex={1000}
          >
            {!isDrawing && distances.length === index + 2 ? (
              <DistanceInfo distance={distance} onReset={resetDistance} />
            ) : (
              <div className="dotOverlay bg-gray-60 px-2 py-1 text-[#fff] text-body-sm-strong font-extrabold rounded-md">
                거리 <span className="number text-yellow-30">{format.formatDistance(distance)}</span>
              </div>
            )}
          </CustomOverlayMap>
        ))}

      <Polyline
        path={isDrawing ? [paths[paths.length - 1], mousePosition] : []}
        strokeWeight={strokeWeight}
        strokeColor={strokeColor}
        strokeOpacity={0.5}
        strokeStyle="solid"
        onCreate={setMoveLine}
        zIndex={1000}
      />

      {isDrawing && clickLine && moveLine && (
        <CustomOverlayMap position={mousePosition} yAnchor={1} zIndex={1000}>
          <div className="flex flex-col gap-1 -translate-y-5">
            <div className="dotOverlay distanceInfo bg-gray-60 px-2 py-1 text-[#fff] rounded-md">
              <p className='text-body-sm-strong font-extrabold'>
                총거리{" "}
                <span className="number text-yellow-30 ">
                  {format.formatDistance(Math.round(clickLine.getLength() + moveLine.getLength()))}
                </span>
              </p>
              <p className='text-body-xs-regular text-coolgray-10'>
                오른쪽 마우스를 클릭하면 거리 계산이 완료됩니다
              </p>
            </div>
          </div>
        </CustomOverlayMap>
      )}
    </>
  );
});

DistanceCalc.displayName = 'DistanceCalc';

export default DistanceCalc;