import clsx from "clsx"
import { useState } from "react"
import Image from "next/image" // Next.js 사용 시

const MapTypeButton = ({
  txt,
  thumbUrl,
  type,
  onClick,
} : {
  txt : string
  thumbUrl? : string
  type : keyof typeof kakao.maps.MapTypeId | undefined
  onClick : (s : keyof typeof kakao.maps.MapTypeId | undefined) => void
}) => {
  const [btnOn, setBtnOn] = useState<Boolean>(false);

  const handleClick = (s : keyof typeof kakao.maps.MapTypeId | undefined) => {
    console.log(s)
    setBtnOn(btnOn ? false : true)
    onClick(btnOn ? undefined : s);
  }
  
  return (
    <button 
      className={clsx(
        'flex flex-col w-[60px] h-[50px] shadow-custom rounded-md overflow-hidden',
      )}
      onClick={() => handleClick(type)}
    >
      {/* 방법 1: Next.js Image 사용 */}
      {thumbUrl && (
        <div className="flex-1 relative">
          <Image 
            src={thumbUrl}
            alt={txt}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      {/* 방법 2: inline style 사용 */}
      {/* <div 
        className="flex-1 bg-no-repeat bg-cover"
        style={{ backgroundImage: `url('${thumbUrl}')` }}
      ></div> */}
      
      <p className={clsx(
        'flex h-[17px] bg-[#fff] text-[10px] font-bold justify-center items-center',
        btnOn && 'bg-blue-90 text-[#fff]'
      )}>{txt}</p>
    </button>
  )
}


const MapTypeChangeMenu = ({
  mapTypeId,
  setChange,
  className
} : {
  mapTypeId : keyof typeof kakao.maps.MapTypeId | undefined
  className? :string
  setChange : (d? : keyof typeof kakao.maps.MapTypeId ) => void
}) => {

  return (
    <div className={clsx('flex gap-2', className)}>
      <MapTypeButton
        txt={'위성지도'}
        onClick={setChange}
        type={'SKYVIEW'}
        thumbUrl={'/images/map/maptype01.png'}
      />
      <MapTypeButton
        txt={'지형지도'}
        onClick={setChange}
        type={'TERRAIN'}
        thumbUrl={'/images/map/maptype02.png'}
      />
    </div>
  )
}

export default MapTypeChangeMenu