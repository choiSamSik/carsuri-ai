"use client"
import { useCookie } from '@/hooks/useCookie';
import clsx from 'clsx';
import { Dispatch, SetStateAction, useEffect } from 'react';

type CheckBoxProps = {
  checked: boolean;
  setChecked: Dispatch<SetStateAction<boolean>>;
  unCheckedSub?: string;
  checkedSub?: string;
  maintain?: {
    isState: boolean;
    cookieName: string;
  };
};


const _config = {
  days: 730
}

const ToggleCheckbox = ({
  checked,
  setChecked,
  unCheckedSub,
  checkedSub,
  maintain
}: CheckBoxProps) => {
  const { delCookie } = useCookie();

  const setCookie = (name: string, value: string, days = _config.days) => {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + days);
    document.cookie = `${name}=${value};expires=${expirationDate.toUTCString()};path=/`;
  };

  const getCookie = (name: string) => {
    const cookieValue = document.cookie
      .split('; ')
      .find(row => row.startsWith(name + '='));
    return cookieValue ? cookieValue.split('=')[1] : undefined;
  };

  useEffect(() => {
    if (maintain?.isState) {
      const savedState = getCookie(maintain.cookieName);
      if (savedState !== undefined) {
        setChecked(savedState === 'true');
      }
    }
  }, [maintain, setChecked]);

  const handleToggle = () => {
    const newState = !checked;
    setChecked(newState);

    if (maintain?.isState) {
      if (newState === false) {
        delCookie(maintain.cookieName)
      } else setCookie(maintain.cookieName, String(newState));
    }
  };

  return (
    <div
      className={clsx(
        'rounded-[1rem] box-border overflow-hidden transition-all duration-75 ease-linear cursor-pointer',
        checked ? 'checked bg-coolgray-80' : 'bg-gray-40',
        unCheckedSub && checkedSub
          ? 'relative w-[3.75rem] h-7 rounded-2xl py-[3px] px-[2px]'
          : 'w-12 h-[1.625rem] p-[2px]',
      )}
      onClick={handleToggle}
    >
      {unCheckedSub && checkedSub && (
        <p
          className={clsx(
            'absolute top-[calc(50%-9px)] text-label-sm-strong text-opacity-white-100',
            checked ? 'left-2' : 'left-7',
          )}
        >
          {checked ? unCheckedSub : checkedSub}
        </p>
      )}
      <div
        className={clsx(
          'w-[1.375rem] h-[1.375rem] rounded-[50%] bg-opacity-white-100 shadow-[0_2px_2px_0_rgba(0,0,0,0.12)] transition-all duration-75 ease-linear',
          checked && unCheckedSub && checkedSub && 'translate-x-[34px]',
          checked && !unCheckedSub && !checkedSub && 'translate-x-[22px]',
        )}
      />
    </div>
  );
};

export default ToggleCheckbox;