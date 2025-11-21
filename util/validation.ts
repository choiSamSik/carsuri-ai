const isKoreanOnly = (value: string) => {
  const regex = /^[가-힣]+$/;
  return regex.test(value);
};

const isKoreanSpace = (value: string) => {
  const regex = /^[가-힣\s]+$/;
  return regex.test(value);
};

const isKoreanCommaSpace = (value: string) => {
  const regex = /^[가-힣,\s]+$/;
  const hasKorean = /[가-힣]/.test(value);

  return regex.test(value) && hasKorean;
};

const isPhoneNum = (value: string) => {
  const regex = /^01[0-9]-\d{4}-\d{4}$/;
  return regex.test(value);
};

const isRegistrationNum = (value: string) => {
  const regex = /^\d{3}-\d{2}-\d{5}$/;
  return regex.test(value);
};

const isAllTypePhoneNum = (value: string) => {
  const regex =
    /^(?:\d{2}-\d{3}-\d{4}|\d{3}-\d{3}-\d{4}|\d{4}-\d{4}|\d{2}-\d{4}-\d{4}|\d{4}-\d{4}-\d{4}|\d{3}-\d{4}-\d{4})$/;
  return regex.test(value);
};

export const validation = {
  isKoreanOnly,
  isKoreanSpace,
  isKoreanCommaSpace,
  isPhoneNum,
  isRegistrationNum,
  isAllTypePhoneNum,
};
