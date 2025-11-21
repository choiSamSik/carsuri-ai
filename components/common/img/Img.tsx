import Image, { ImageProps } from 'next/image';
import clsx from 'clsx';

interface Props extends ImageProps {
  alt: string;
  src: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
}

const Img: React.FC<Props> = ({
  alt = '',
  src = '',
  width = 0,
  height = 0,
  fill = false,
  className = '',
  ...props
}) => {
  if (src === 'loading') {
    return (
      <div
        className={clsx(
          width && `w-[${width}px]`,
          height && `h-[${height}px]`,
          fill && 'w-full h-full',
          `flex items-center justify-center border border-solid border-coolgray-20 bg-gray-10`,
          className,
        )}
      >
        <Image alt="spinner" src="/images/loading_file.gif" width={20} height={20} />
      </div>
    );
  }
  return (
    <Image
      alt={alt}
      src={src}
      fill={fill}
      className={clsx(
        width && `w-[${width}px]`,
        height && `h-[${height}px]`,
        fill && 'w-full h-full',
        className,
      )}
      {...(fill ? {} : { width, height })}
      {...(fill ? { sizes: '100% 100%' } : {})}
      {...props}
    />
  );
};

export default Img;
