'use client';

import { forwardRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import clsx from 'clsx';

type ButtonColor = 'primary-bg' | 'sub-bg' | 'primary-bd' | 'sub-bd' | 'sub-dark-bd' | 'gray-bd';
type ButtonSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'full' | 'w-full';
type Icon = 'false' | 'leading' | 'trailing';

interface ButtonProps {
  as?: React.ElementType;
  buttonColor?: ButtonColor;
  buttonSize?: ButtonSize;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  children: React.ReactNode;
  isPending?: boolean;
  icon?: Icon;
  role?:string
}

const ButtonNormal = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      as: Component = 'button', // 기본값 'button'
      buttonColor = 'primary-bg',
      buttonSize = 'lg',
      href,
      role,
      onClick,
      className,
      disabled = false,
      children,
      icon,
      isPending = false,
    },
    ref,
  ) => {
    const router = useRouter();

    const handleClick = () => {
      if (onClick) {
        onClick();
      } else if (href) {
        router.push(href);
      }
    };

    return (
      <Component
        type="button"
        href={href}
        className={clsx(
          'box-border flex flex-row items-center justify-center gap-1 transition-colors duration-150 ease-linear',
          buttonColor === 'primary-bg' &&
            !disabled &&
            'bg-primary-main text-opacity-white-100 !hover:bg-primary-dark-10 !active:bg-primary-dark-10',
          buttonColor === 'sub-bg' &&
            !disabled &&
            'bg-coolgray-10 text-coolgray-60 hover:bg-coolgray-20 active:bg-coolgray-20',
          buttonColor === 'primary-bd' &&
            !disabled &&
            'border-solid border-primary-default text-primary-default hover:border-primary-dark-10 hover:text-primary-dark-10 active:border-primary-dark-10 active:text-primary-dark-10',
          buttonColor === 'sub-bd' &&
            !disabled &&
            'border-solid border-coolgray-10 text-coolgray-60 hover:border-coolgray-20 active:border-coolgray-20',
          buttonColor === 'gray-bd' &&
            !disabled &&
            'border-solid border-coolgray-20 text-text-primary hover:border-coolgray-30 active:border-coolgray-30',
          buttonColor === 'sub-dark-bd' && 'border-solid border-coolgray-20 text-coolgray-60',
          buttonSize === 'xxs' && 'h-7 text-label-xs-strong rounded-lg px-2 border',
          buttonSize === 'xs' && 'h-9 text-label-sm-strong rounded-lg px-3 border',
          buttonSize === 'sm' && 'h-10 text-label-sm-strong rounded-lg px-4 border-2',
          buttonSize === 'md' && 'h-11 text-label-sm-strong rounded-lg px-4 border-2',
          buttonSize === 'lg' && 'h-12 text-label-md-strong rounded-xl px-4 border-2',
          buttonSize === 'full' && 'w-full h-12 text-label-md-strong rounded-xl px-4 border-2',
          disabled &&
            'bg-gray-20 text-gray-60 cursor-default hover:bg-gray-20 hover:text-gray-60 active:bg-gray-20 active:text-gray-60',
          className,
        )}
        onClick={() => {
          !disabled && handleClick();
        }}
        disabled={disabled}
        ref={ref}
      >
        {!isPending && children}
        {isPending && <Image src={'/images/loading.gif'} alt="loading" width={20} height={20} />}
      </Component>
    );
  },
);

ButtonNormal.displayName = 'ButtonNormal';

export default ButtonNormal;
