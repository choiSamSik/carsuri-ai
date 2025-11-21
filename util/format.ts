import dayjs from 'dayjs';

/** 01로 시작하는 핸드폰 번호 format */
const phoneNumber = (value: string) => {
  if (value.length > 13) {
    return value;
  }

  const numbersOnly = value.replace(/\D/g, '');

  // 첫 세 자리를 추출해서 010~019 범위에 있는지 확인
  const prefix = numbersOnly.substring(0, 3);
  if (!/^01[0-9]$/.test(prefix)) {
    return numbersOnly; // 올바른 범위가 아닐 때는 포맷하지 않고 그대로 반환
  }

  // 첫 3자리와 그 다음 4자리, 마지막 4자리로 나눔
  const match = numbersOnly.match(/^(\d{0,3})(\d{0,4})(\d{0,4})$/);

  if (!match) return value;

  // 포매팅: "XXX-XXXX-XXXX" 형식으로 변환
  const [, part1, part2, part3] = match;
  return [part1, part2, part3].filter(Boolean).join('-');
};

/** 전화번호 format */
const allTypePhoneNum = (value?: string) => {
  if (!value) return '';
  // 숫자만
  const numbersOnly = value.replace(/\D/g, '');

  if (numbersOnly.length === 8) {
    // 회사번호 (4-4)
    const match = numbersOnly.match(/^(\d{4})(\d{4})$/);
    if (match) {
      return `${match[1]}-${match[2]}`;
    }
  } else if (numbersOnly.length === 9) {
    // 지역전화 (2-3-4)
    const match = numbersOnly.match(/^(\d{2})(\d{3})(\d{4})$/);
    if (match) {
      return `${match[1]}-${match[2]}-${match[3]}`;
    }
  } else if (numbersOnly.length === 10) {
    // 지역전화 (3-3-4)
    const match = numbersOnly.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `${match[1]}-${match[2]}-${match[3]}`;
    }
  } else if (numbersOnly.length === 11) {
    // 핸드폰 (3-4-4)
    const match = numbersOnly.match(/^(\d{3})(\d{4})(\d{4})$/);
    if (match) {
      return `${match[1]}-${match[2]}-${match[3]}`;
    }
  } else if (numbersOnly.length === 12) {
    // 기타 (4-4-4)
    const match = numbersOnly.match(/^(\d{4})(\d{4})(\d{4})$/);
    if (match) {
      return `${match[1]}-${match[2]}-${match[3]}`;
    }
  }
  return numbersOnly;
};

/** 사업자 등록 번호 format */
const registrationNumber = (value: string) => {
  const numbersOnly = value.replace(/\D/g, '');

  const match = numbersOnly.match(/^(\d{0,3})(\d{0,2})(\d{0,5})$/);
  if (!match) return value;

  const [, part1, part2, part3] = match;

  return [part1, part2, part3].filter(Boolean).join('-');
};

/** 주민등록번호 앞자리 */
const validateRegistrationNumberPrefix = (value: string) => {
  // 첫째 자리는 0~9
  if (value.length === 1) {
    if (!/^[0-9]$/.test(value)) {
      return value.slice(0, -1);
    }
  }

  // 두 번째 자리는 0~9
  else if (value.length === 2) {
    if (!/^[0-9]$/.test(value[1])) {
      return value.slice(0, -1);
    }
  }

  // 세 번째 자리는 0 또는 1
  else if (value.length === 3) {
    if (!/^[01]$/.test(value[2])) {
      return value.slice(0, -1);
    }
  }

  // 네 번째 자리는 세 번째 자리가 0일 경우 1-9, 세 번째 자리가 1일 경우 0-2
  else if (value.length === 4) {
    if (value[2] === '0') {
      if (!/^[1-9]$/.test(value[3])) {
        return value.slice(0, -1);
      }
    } else if (value[2] === '1') {
      if (!/^[0-2]$/.test(value[3])) {
        return value.slice(0, -1);
      }
    }
  }

  // 다섯 번째 자리는 0~3
  else if (value.length === 5) {
    if (!/^[0-3]$/.test(value[4])) {
      return value.slice(0, -1);
    }
  }

  // 여섯 번째 자리는 다섯 번째 자리가 0이면 1~9, 1 또는 2이면 0~9, 3이면 0~1
  else if (value.length === 6) {
    if (value[4] === '0') {
      if (!/^[1-9]$/.test(value[5])) {
        return value.slice(0, -1);
      }
    } else if (['1', '2'].includes(value[4])) {
      if (!/^[0-9]$/.test(value[5])) {
        return value.slice(0, -1);
      }
    } else if (value[4] === '3') {
      if (!/^[01]$/.test(value[5])) {
        return value.slice(0, -1);
      }
    }
  }

  return value;
};

const validateRegistrationNumberSuffix = (value: string) => {
  const numberValue = parseInt(value);
  if (numberValue < 1 || numberValue > 4) {
    value = '';
  }

  return value;
};

/** 한글 */
const korean = (value: string) => {
  const regex = /^[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s]+$/;
  return value
    .split('')
    .filter((char) => regex.test(char))
    .join('');
};

/** 한글 + 공백 */
const koreanSpace = (value: string) => {
  const regex = /^[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s]+$/;
  return value
    .split('')
    .filter((char) => regex.test(char))
    .join('');
};

/** 한글 + 공백 + 쉼표 */
const koreanCommaSpace = (value: string) => {
  const regex = /^[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s,]+$/;
  return value
    .split('')
    .filter((char) => regex.test(char))
    .join('');
};

const MMDD = (date?: number) => {
  const today = new Date();
  if (!date) {
    return `${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(
      2,
      '0',
    )}`;
  }
  const now = new Date(date);

  return `${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
};

const YYYYMMDD = (date?: number) => {
  const today = new Date();
  if (!date) {
    return `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(
      today.getDate(),
    ).padStart(2, '0')}`;
  }
  const now = new Date(date);

  return `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(
    now.getDate(),
  ).padStart(2, '0')}`;
};

const YYYYMMDDstr = (input: Date | number | string, dot: boolean = true): string => {
  const date = new Date(input);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  if (!dot) return `${year}${month}${day}`;

  return `${year}.${month}.${day}`;
};

const YYYYMMDDKR = (date?: number, locale: string = 'ko-KR') => {
  const today = new Date();

  const formatDate = (date: Date) => {
    const formatter = new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: '2-digit',
    });
    const [year, month] = formatter.formatToParts(date).reduce(
      (acc, part) => {
        if (part.type === 'year') acc[0] = part.value;
        if (part.type === 'month') acc[1] = part.value;
        return acc;
      },
      ['', ''],
    );
    return `${year}년 ${month}월`;
  };

  if (!date) {
    return formatDate(today);
  }

  const now = new Date(date);
  return formatDate(now);
};

const estimateDate = (timestamp?: number, locale: string = 'ko-KR'): string => {
  const date = timestamp ? new Date(timestamp) : new Date();
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  // 한국어 > 요일 첫 글자만 표시
  if (locale === 'ko-KR') {
    const dayOfWeek = dayNames[date.getDay()];
    return `${year}.${month}.${day}(${dayOfWeek.charAt(0)})`;
  }

  // 다른 locale > 전체 요일 표시
  const dayOfWeek = dayNames[date.getDay()];
  return `${year}.${month}.${day}(${dayOfWeek})`;
};

const meetingTime = (timestamp?: number, locale: string = 'ko-KR'): string => {
  const date = timestamp ? new Date(timestamp) : new Date();
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const isPM = hours >= 12;

  const formattedHours = (isPM ? hours - 12 : hours) || 12;
  const period = isPM ? '오후' : '오전';

  const dayOfWeek = dayNames[date.getDay()];

  return `${year}-${month}-${day} ${dayOfWeek}요일 ${period} ${formattedHours}시 ${minutes}분`;
};

const won = (num: number | null | undefined) => {
  if (Number.isNaN(num)) return '0';
  return num?.toLocaleString() ?? '';
};

const hundredMillionWon = (num?: number) => {
  if (typeof num !== 'number' || Number.isNaN(num)) {
    return '0원';
  }

  const isNegative = num < 0;
  num = Math.abs(num);

  const eok = Math.floor(num / 100_000_000); // 억 단위 계산
  const rem = num % 100_000_000;
  const man = Math.floor(rem / 10_000); // 만원 단위 계산

  let result = isNegative ? '-' : ''; // 음수일 경우 '-' 부호 추가

  if (eok > 0) {
    // 억 단위에 3자리마다 콤마 추가
    const formattedEok = eok.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    result += `${formattedEok}억`;
  }
  if (man > 0) {
    // 만원 단위에 3자리마다 콤마 추가
    const formattedMan = man.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (eok > 0) {
      result += ' ';
    }
    result += `${formattedMan}만원`;
  }
  // 억과 만원 단위가 모두 0일 경우 '0원' 반환
  if (eok === 0 && man === 0) {
    result = '0원';
  }
  return result;
};

const number = (num?: number | string | null) => {
  if (num === null || num === '') return '';

  const toNum = String(num).split(',').join('');
  const [integer, floatted] = toNum.split('.');

  if (floatted === '' && toNum.split('.').length === 2) {
    return (+integer).toLocaleString() + '.';
  }

  if (toNum.split('.').length === 1) {
    return (+toNum).toLocaleString();
  }

  return `${(+integer).toLocaleString()}.${floatted}`;
};

/** 시간 값을 HH:MM 형태로 변환하는 함수 */
const formatTime = (timestamp: string): string => {
  const date = new Date(parseInt(timestamp, 10));
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const chatTime = (timestamp?: number): string => {
  if (typeof timestamp === 'undefined') {
    return '';
  }
  const now = dayjs();
  const inputTime = dayjs(timestamp);
  const diffMinutes = now.diff(inputTime, 'minute');
  const diffHours = now.diff(inputTime, 'hour');
  const diffDays = now.diff(inputTime, 'day');

  if (diffMinutes < 1) {
    return '방금';
  } else if (diffMinutes < 60) {
    return `${diffMinutes}분 전`;
  } else if (diffHours < 24) {
    return `${diffHours}시간 전`;
  } else if (diffDays < 30) {
    return `${diffDays}일 전`;
  } else {
    return inputTime.format('YYYY년 MM월 DD일');
  }
};

const getFormattedUrl = (url: string | undefined): string | undefined => {
  if (!url) return undefined;
  return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
};

const formatAddress = (fullAddress: string): string => {
  // 숫자와 그 이후 모든 내용 제거
  const cleaned = fullAddress.replace(/\s*\d+.*$/, '');
  
  // "시 구 동" 또는 "구 동" 패턴 찾기
  const match = cleaned.match(/(?:([가-힣]+시)\s)?([가-힣]+구)\s([가-힣]+동)/);
  
  if (match) {
    return match[1] ? `${match[1]} ${match[2]} ${match[3]}` : `${match[2]} ${match[3]}`;
  }
  
  return cleaned;
};


const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  } else {
    return `${(meters / 1000).toFixed(2)}km`;
  }
};

/**
 * 미터 단위 거리를 KM으로만 변환 (항상 km 단위)
 * @param meters - 미터 단위 거리
 * @returns km 단위 문자열 (예: "0.35km", "3.52km")
 */
const toKilometers = (meters: number): string => {
  return `${(meters / 1000).toFixed(2)}km`;
};

/**
 * 미터 단위 거리를 M으로만 변환 (항상 m 단위)
 * @param meters - 미터 단위 거리
 * @returns m 단위 문자열 (예: "350m", "3520m")
 */
const toMeters = (meters: number): string => {
  return `${Math.round(meters)}m`;
};


export const format = {
  phoneNumber,
  allTypePhoneNum,
  registrationNumber,
  korean,
  koreanSpace,
  koreanCommaSpace,
  validateRegistrationNumberPrefix,
  validateRegistrationNumberSuffix,
  MMDD,
  YYYYMMDD,
  YYYYMMDDstr,
  YYYYMMDDKR,
  estimateDate,
  meetingTime,
  won,
  number,
  hundredMillionWon,
  formatTime,
  chatTime,
  getFormattedUrl,
  formatAddress,
  formatDistance
};
