import clsx from 'clsx';

type Props = {
  title?: string;
  description: string[];
  className?: string;
};

const BoxNoti = ({ title, description, className = '' }: Props) => {
  return (
    <div
      className={clsx('w-full flex flex-row items-start justify-start gap-3 rounded-lg', className)}
    >
      {title && <p className="text-body-xs-strong text-text-primary">{title}</p>}

      <ul className="flex flex-col items-start justify-start">
        {description.map((data, idx) => (
          <li
            className="relative text-body-xs-regular text-text-light pl-2 break-all after:absolute after:w-[2.5px] after:h-[2.5px] after:rounded-[1.25px] after:top-[7.75px] after:left-0 after:bg-text-light"
            key={idx}
          >
            {data}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BoxNoti;
