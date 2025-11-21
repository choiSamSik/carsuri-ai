export const toQuery = <T extends object>(obj: T): string => {
  return Object.entries(obj)
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
};
