'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const Loading: React.FC = () => {
  const [isIphone, setIsIphone] = useState<Boolean>(false);

  useEffect(() => {
    if (/iphone/i.test(navigator.userAgent.toLowerCase())) {
      setIsIphone(true);
    } else {
      setIsIphone(false);
    }
  }, []);
  return (
    <div className="w-full h-[calc(100dvh-255.55px)] mobile:sm:max-h-dvh flex flex-col justify-center items-center">
      <div className="flex flex-col items-center justify-center gap-4 translate-y-[-80px]">
        <div className={'relative w-[100px] h-[100px] mx-auto'}>
          {
            <Image
              src={'/images/icon_loading_02.gif'}
              alt=""
              width={100}
              height={100}
              unoptimized
            />
          }
        </div>
        <p className="text-label-md-strong text-text-default">잠시만 기다려 주세요!</p>
      </div>
    </div>
  );
};

export default Loading;

// "use client";
// import Image from 'next/image';
// import React, { useEffect, useState } from 'react';

// const _config = {
//   loadingDelayTime: 700 // 로딩 이미지 ... 초후 나타나게 설정
// }

// const Loading: React.FC = () => {
//   const [isIphone, setIsIphone] = useState<boolean>(false);
//   const [isLoadingVisible, setIsLoadingVisible] = useState<boolean>(false);
//   const [isPageLoaded, setIsPageLoaded] = useState<boolean>(false);

//   useEffect(() => {
//     if (/iphone/i.test(navigator.userAgent.toLowerCase())) {
//       setIsIphone(true);
//     } else {
//       setIsIphone(false);
//     }

//     const timeoutId = setTimeout(() => {
//       setIsLoadingVisible(true);
//     }, _config.loadingDelayTime);

//     window.onload = () => {
//       setIsPageLoaded(true);
//       clearTimeout(timeoutId);
//     };

//     return () => clearTimeout(timeoutId);
//   }, []);

//   if (isPageLoaded) {
//     return null;
//   }

//   return (
//     <div className="w-full h-[calc(100dvh-255.55px)] mobile:sm:max-h-dvh flex flex-col justify-center items-center">
//       {isLoadingVisible && (
//         <div className="flex flex-col items-center justify-center gap-4 translate-y-[-80px]">
//           <div className="relative w-[100px] h-[100px] mx-auto">
//             <Image src={'/images/icon_loading_02.gif'} alt="" width={100} height={100} />
//           </div>
//           <p className="text-label-md-strong text-text-default">잠시만 기다려 주세요!</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Loading;
