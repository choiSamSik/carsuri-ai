import { Dispatch, SetStateAction } from 'react';
import clsx from 'clsx';

type Props = {
  data: string[];
  tab: number;
  setTab?: Dispatch<SetStateAction<number>>;
};

const Tab = ({ data, tab, setTab }: Props) => {
  return (
    <ul className="w-full flex flex-row items-center justify-center gap-4 px-4 border-b border-solid border-opacity-black-5">
      {data.map((data, idx) => (
        <li
          key={idx}
          className={clsx(
            `relative flex-1 py-3 px-[2px] cursor-pointer text-label-md-strong text-center transition-colors duration-75 ease-linear after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-coolgray-90 after:transition-opacity after:duration-75 after:ease-linear`,
            tab === idx + 1
              ? 'text-text-cg-dark after:opacity-100'
              : 'text-text-cg-light after:opacity-0',
          )}
          onClick={() => {
            setTab?.(idx + 1);
          }}
        >
          {data}
        </li>
      ))}
    </ul>
  );
};

export default Tab;
