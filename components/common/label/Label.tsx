'use client';

import React from 'react';
import clsx from 'clsx';

type IconType = 'cancel' | 'certification' | 'certification-bg';

export type IconColor =
  | 'white'
  | 'gray'
  | 'coolgray'
  | 'primary'
  | 'purple'
  | 'purple-opacity'
  | 'pink'
  | 'blue'
  | 'blue-opacity'
  | 'red'
  | 'yellow'
  | 'orange'
  | 'teal';
type IconSize = 'xsmall' | 'small' | 'medium';
type IconLocation = 'front' | 'back';

type LabelProps = {
  title: string;
  icon?: boolean;
  iconType?: IconType;
  color?: IconColor;
  iconClick?: () => void;
  size?: IconSize;
  iconLocation?: IconLocation;
  className?: string;
};

const Icon = ({
  type,
  onClick,
  color,
}: {
  type: IconType;
  onClick?: () => void;
  color: IconColor;
}) => {
  const renderIcon = () => {
    switch (type) {
      case 'cancel':
        return (
          <svg
            className="w-[14px] h-[14px] fill-none"
            viewBox="0 0 14 14"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className={clsx(
                color === 'gray' && 'fill-gray-60',
                color === 'coolgray' && 'fill-coolgray-60',
                color === 'primary' && 'fill-primary-default',
                color === 'purple' && 'fill-purple-60',
                color === 'pink' && 'fill-pink-60',
                color === 'blue' && 'fill-blue-60',
                color === 'red' && 'fill-red-60',
                color === 'yellow' && 'fill-yellow-60',
                color === 'orange' && 'fill-orange-60',
                color === 'teal' && 'fill-teal-60',
                color === 'blue-opacity' && 'fill-blue-60',
                color === 'purple-opacity' && 'fill-purple-60',
              )}
              d="M4.6501 10.2L7.0001 7.84998L9.3501 10.2L10.2001 9.34998L7.8501 6.99998L10.2001 4.64998L9.3501 3.79998L7.0001 6.14998L4.6501 3.79998L3.8001 4.64998L6.1501 6.99998L3.8001 9.34998L4.6501 10.2ZM7.0001 13.4C6.12232 13.4 5.29454 13.2333 4.51676 12.9C3.73899 12.5666 3.05843 12.1083 2.4751 11.525C1.89176 10.9416 1.43343 10.2611 1.1001 9.48331C0.766764 8.70553 0.600098 7.87775 0.600098 6.99998C0.600098 6.11109 0.766764 5.28053 1.1001 4.50831C1.43343 3.73609 1.89176 3.05831 2.4751 2.47498C3.05843 1.89164 3.73899 1.43331 4.51676 1.09998C5.29454 0.766642 6.12232 0.599976 7.0001 0.599976C7.88899 0.599976 8.71954 0.766642 9.49177 1.09998C10.264 1.43331 10.9418 1.89164 11.5251 2.47498C12.1084 3.05831 12.5668 3.73609 12.9001 4.50831C13.2334 5.28053 13.4001 6.11109 13.4001 6.99998C13.4001 7.87775 13.2334 8.70553 12.9001 9.48331C12.5668 10.2611 12.1084 10.9416 11.5251 11.525C10.9418 12.1083 10.264 12.5666 9.49177 12.9C8.71954 13.2333 7.88899 13.4 7.0001 13.4Z"
            />
          </svg>
        );
      case 'certification':
        return (
          <svg
            className="w-[14px] h-[14px] fill-none"
            viewBox="0 0 18 18"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className={clsx(
                color === 'gray' && 'fill-gray-60',
                color === 'coolgray' && 'fill-coolgray-60',
                color === 'primary' && 'fill-primary-default',
                color === 'purple' && 'fill-purple-60',
                color === 'pink' && 'fill-pink-60',
                color === 'blue' && 'fill-blue-60',
                color === 'red' && 'fill-red-60',
                color === 'yellow' && 'fill-yellow-60',
                color === 'orange' && 'fill-orange-60',
                color === 'teal' && 'fill-teal-60',
                color === 'blue-opacity' && 'fill-blue-60',
                color === 'purple-opacity' && 'fill-purple-60',
              )}
              d="M8.2125 9.52481L7.1625 8.4748C7.0125 8.3248 6.8375 8.2498 6.6375 8.2498C6.4375 8.2498 6.2625 8.3248 6.1125 8.4748C5.9625 8.6248 5.8875 8.80293 5.8875 9.00918C5.8875 9.21543 5.9625 9.39356 6.1125 9.54355L7.6875 11.1373C7.8375 11.2873 8.0125 11.3623 8.2125 11.3623C8.4125 11.3623 8.5875 11.2873 8.7375 11.1373L11.925 7.9498C12.075 7.79981 12.15 7.62168 12.15 7.41543C12.15 7.20918 12.075 7.03105 11.925 6.88105C11.775 6.73105 11.5969 6.65605 11.3906 6.65605C11.1844 6.65605 11.0063 6.73105 10.8563 6.88105L8.2125 9.52481ZM9 16.4248C8.9125 16.4248 8.83125 16.4186 8.75625 16.4061C8.68125 16.3936 8.60625 16.3748 8.53125 16.3498C6.84375 15.7873 5.5 14.7467 4.5 13.2279C3.5 11.7092 3 10.0748 3 8.3248V4.78105C3 4.46855 3.09062 4.1873 3.27188 3.9373C3.45313 3.6873 3.6875 3.50605 3.975 3.39355L8.475 1.70605C8.65 1.64355 8.825 1.6123 9 1.6123C9.175 1.6123 9.35 1.64355 9.525 1.70605L14.025 3.39355C14.3125 3.50605 14.5469 3.6873 14.7281 3.9373C14.9094 4.1873 15 4.46855 15 4.78105V8.3248C15 10.0748 14.5 11.7092 13.5 13.2279C12.5 14.7467 11.1562 15.7873 9.46875 16.3498C9.39375 16.3748 9.31875 16.3936 9.24375 16.4061C9.16875 16.4186 9.0875 16.4248 9 16.4248ZM9 14.9248C10.3 14.5123 11.375 13.6873 12.225 12.4498C13.075 11.2123 13.5 9.83731 13.5 8.3248V4.78105L9 3.09355L4.5 4.78105V8.3248C4.5 9.83731 4.925 11.2123 5.775 12.4498C6.625 13.6873 7.7 14.5123 9 14.9248Z"
            />
          </svg>
        );
      case 'certification-bg':
        return (
          <svg
            className="w-[14px] h-[14px] fill-none"
            viewBox="0 0 18 18"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className={clsx(
                color === 'gray' && 'fill-gray-60',
                color === 'coolgray' && 'fill-coolgray-60',
                color === 'primary' && 'fill-primary-default',
                color === 'purple' && 'fill-purple-60',
                color === 'pink' && 'fill-pink-60',
                color === 'blue' && 'fill-blue-60',
                color === 'red' && 'fill-red-60',
                color === 'yellow' && 'fill-yellow-60',
                color === 'orange' && 'fill-orange-60',
                color === 'teal' && 'fill-teal-60',
                color === 'blue-opacity' && 'fill-blue-60',
                color === 'purple-opacity' && 'fill-purple-60',
              )}
              d="M8.2125 9.52481L7.1625 8.4748C7.0125 8.3248 6.8375 8.2498 6.6375 8.2498C6.4375 8.2498 6.2625 8.3248 6.1125 8.4748C5.9625 8.6248 5.8875 8.80293 5.8875 9.00918C5.8875 9.21543 5.9625 9.39356 6.1125 9.54355L7.6875 11.1373C7.8375 11.2873 8.0125 11.3623 8.2125 11.3623C8.4125 11.3623 8.5875 11.2873 8.7375 11.1373L11.925 7.9498C12.075 7.79981 12.15 7.62168 12.15 7.41543C12.15 7.20918 12.075 7.03105 11.925 6.88105C11.775 6.73105 11.5969 6.65605 11.3906 6.65605C11.1844 6.65605 11.0063 6.73105 10.8563 6.88105L8.2125 9.52481ZM9 16.4248C8.9125 16.4248 8.83125 16.4186 8.75625 16.4061C8.68125 16.3936 8.60625 16.3748 8.53125 16.3498C6.84375 15.7873 5.5 14.7467 4.5 13.2279C3.5 11.7092 3 10.0748 3 8.3248V4.78105C3 4.46855 3.09062 4.1873 3.27188 3.9373C3.45313 3.6873 3.6875 3.50605 3.975 3.39355L8.475 1.70605C8.65 1.64355 8.825 1.6123 9 1.6123C9.175 1.6123 9.35 1.64355 9.525 1.70605L14.025 3.39355C14.3125 3.50605 14.5469 3.6873 14.7281 3.9373C14.9094 4.1873 15 4.46855 15 4.78105V8.3248C15 10.0748 14.5 11.7092 13.5 13.2279C12.5 14.7467 11.1562 15.7873 9.46875 16.3498C9.39375 16.3748 9.31875 16.3936 9.24375 16.4061C9.16875 16.4186 9.0875 16.4248 9 16.4248ZM9 14.9248C10.3 14.5123 11.375 13.6873 12.225 12.4498C13.075 11.2123 13.5 9.83731 13.5 8.3248V4.78105L9 3.09355L4.5 4.78105V8.3248C4.5 9.83731 4.925 11.2123 5.775 12.4498C6.625 13.6873 7.7 14.5123 9 14.9248Z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`w-[14px] h-[14px] ${onClick ? 'cursor-pointer' : ''}`} onClick={onClick}>
      {renderIcon()}
    </div>
  );
};

/**
 * 공통 label component
 * @title string, label title
 * @icon boolean, label icon 유/무
 * @iconType cancel
 * @color gray, coolgray, primary, purple, pink, blue, red, yellow, orange, teal
 * @iconClick Function, label icon 클릭 시 기능
 * @size small, medium
 * @iconLocation icon의 위치
 * @className small, medium
 */
const Label: React.FC<LabelProps> = ({
  title,
  icon = false,
  iconType = 'cancel',
  iconClick,
  color = 'gray',
  size = 'small',
  iconLocation = 'back',
  className = '',
}) => {
  return (
    <div
      className={clsx(
        'px-2 rounded flex items-center justify-center cursor-default gap-1',
        color === 'white' && 'bg-opacity-white-100 border border-solid border-opacity-black-5',
        color === 'gray' && 'bg-gray-10',
        color === 'coolgray' && 'bg-coolgray-10',
        color === 'primary' && 'bg-primary-light-40',
        color === 'purple' && 'bg-purple-10',
        color === 'pink' && 'bg-pink-10',
        color === 'blue' && 'bg-blue-10',
        color === 'red' && 'bg-red-10',
        color === 'yellow' && 'bg-yellow-10',
        color === 'orange' && 'bg-orange-10',
        color === 'teal' && 'bg-teal-10',
        color === 'blue-opacity' && 'bg-blue-opacity-10',
        color === 'purple-opacity' && 'bg-purple-opacity-10',
        size === 'xsmall' && 'h-5',
        size === 'small' && 'h-6',
        size === 'medium' && 'h-7',
        className,
      )}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      {icon && iconLocation === 'front' && (
        <Icon type={iconType} onClick={iconClick} color={color} />
      )}
      <p
        className={clsx(
          color === 'white' && 'text-text-light',
          color === 'gray' && 'text-gray-60',
          color === 'coolgray' && 'text-coolgray-60',
          color === 'primary' && 'text-primary-default',
          color === 'purple' && 'text-purple-60',
          color === 'pink' && 'text-pink-60',
          color === 'blue' && 'text-blue-60',
          color === 'red' && 'text-red-60',
          color === 'yellow' && 'text-yellow-60',
          color === 'orange' && 'text-orange-60',
          color === 'teal' && 'text-teal-60',
          color === 'blue-opacity' && 'text-blue-60',
          color === 'purple-opacity' && 'text-purple-60',
          size === 'xsmall' && 'text-label-xxs-strong',
          size === 'small' && 'text-label-xs-strong',
          size === 'medium' && 'text-label-xs-strong',
        )}
      >
        {title}
      </p>
      {icon && iconLocation === 'back' && (
        <Icon type={iconType} onClick={iconClick} color={color} />
      )}
    </div>
  );
};

export default Label;
