export const REGEX_BIZ = {
  url: {
    x: /^(https?:\/\/)?(www\.)?(twitter\.com|x\.com)\/([a-zA-Z0-9_]{1,15})(\?.*)?\/?$|^$/,
    facebook: /^(https?:\/\/)?(www\.)?facebook\.com\/[a-zA-Z0-9\.\-_]+(\?.*)?\/?$|^$/,
    instagram: /^(https?:\/\/)?(www\.)?instagram\.com\/([a-zA-Z0-9_\.]+)(\?.*)?\/?$|^$/,
    youtube:
      /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|@)|youtu\.be\/)([a-zA-Z0-9_-]+)(\?.*)?\/?$|^$/,
    common: /^(https?:\/\/)?([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(\/[a-zA-Z0-9@:%_\+.~#?&//=]*)?\/?$|^$/,
  },
  koreanBirth: /^(\d{2})(0[1-9]|1[0-2])([0-2][1-9]|3[01])$/,
  koreanBirthAll: /^(\d{4})(0[1-9]|1[0-2])([0-2][1-9]|3[01])$/,
  phoneNumber: /^(\d{4}-\d{4}|(02|0[2-9]\d?)-\d{3,4}-\d{4}|01[0-9]-\d{4}-\d{4}|\d{4}-\d{4}-\d{4})$/,
  registrationNumberPrefix:
    /^([0-9]{2})([0-1])([0-9]{1})(([1-9])|([0-2]))([0-3])(([1-9])|([0-9])|([01]))$/,
  korean:
    /^(?!.*\s{2})[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s]{2,}[가-힣]$/,
  koreanName:
    /^(?!.*\s{2})[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s]{2,}$/,
  koreanComma:
    /^(?!.*\s{2})(?!^\s)(?!.*,\s*$)[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s,]+$/,
  koreanWithNumber:
    /^(?!.*\s{2})[가-힣ㄱ-ㅎㅏ-ㅣ\u1100-\u1112\u318D\u119E\u11A2\u2022\u2025\u00B7\uFE55\s0-9]{2,}[가-힣0-9]$/,
  businessNumber: /^(\d{3}-\d{2}-\d{5})$/,
  brandName: /^(?!.*\s{2})(?!.*\s$)(?=.*[가-힣a-zA-Z0-9])[\&\/가-힣a-zA-Z0-9\s]{1,20}$/,
  numberWithDash: /^[0-9-]+$/,
};
