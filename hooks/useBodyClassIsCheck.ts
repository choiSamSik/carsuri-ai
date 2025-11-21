export const useBodyClassIsCheck = (className: string) => {
    if (typeof window === 'undefined') return false;
    return document.body.classList.contains(className);
}