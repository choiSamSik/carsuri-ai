import { CustomOverlayMap } from "react-kakao-maps-sdk"
import { MarkerLabel } from "../label"
import clsx from "clsx"
import { useEffect, useState } from "react"
import DotMarker from "./DotMarker"

const MinifyClientMarker = ({
  lat,
  lng,
  type,
  onClick,
} : {
  lat:number
  lng:number
  type:number
  onClick?: () => void
}) => {
  const _style = {
    
  }

  const [vehicleNumber, setVehicleNumber] = useState('');


  useEffect(() => {
    setVehicleNumber(generateRandomVehicleNumber());
  }, []);

  const generateRandomVehicleNumber = () => {
    
    const prefixNum = Math.floor(Math.random() * 90) + 10;
    
    const middleLetter = ['가', '나', '다', '라', '마', '바', '사', '아', '자', '차', '카', '타', '파', '하'][Math.floor(Math.random() * 14)];

    // 뒷자리 숫자 4자리 (0000-9999)
    const suffixNum = String(Math.floor(Math.random() * 10000)).padStart(4, '0');

    return `${prefixNum}${middleLetter}${suffixNum}`;
  };

  return (
    <>

      <CustomOverlayMap
        position={{
          lat:lat,
          lng:lng
        }}
        zIndex={10}
      >
        <div className="border border-solid border-gray-20 rounded-lg bg-[#fff] shadow-custom absolute"
          style={{
            "transform" : "translate(calc(-50% + 3px), -110%)"
          }}
          onClick={onClick}
        >
          <div className="h-[6px] rounded-t-lg overflow-hidden bg-gray-20">
            <div className={clsx(
              "h-full",
              type === 1 && 'w-[20%] bg-[rgba(49,26,255,1)]',
              type === 3 && 'w-[80%] bg-[rgba(250,84,28,1)]'
            )}></div>
          </div>
          <div className="p-2">
            <p className="text-body-lg-strong">{vehicleNumber}</p>
            <div className="flex gap-2 mt-2">
              <MarkerLabel
                txt="비정기"
                theme="primary"
              />
              {
                type === 1 && <MarkerLabel
                  txt="신규접수"
                  theme="primary"
                />
              }
              {
                type === 3 && <MarkerLabel
                  txt="처리지연"
                  theme="orange"
                />
              }
              
            </div>
          </div>

          <div  
            style={{
              display: 'block',
              position: 'absolute',
              right: 'calc(50% - 8px)',
              top: '100%',
              borderTop: '8px solid #fff',
              borderRight: '8px solid transparent',
              borderLeft: '8px solid transparent',
            }}
          >
          </div>

        </div>

        {/* <div className={clsx(

          "w-[6px] h-[6px] rounded-full",
          type === 1 && 'bg-[rgba(49,26,255,1)]',
          type === 3 && 'bg-[rgba(250,84,28,1)]'
        )}></div> */}
      </CustomOverlayMap>
    </>
  )
}

export default MinifyClientMarker