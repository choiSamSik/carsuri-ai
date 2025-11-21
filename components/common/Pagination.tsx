'use client';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import './style.scss';

interface Props {
  setCurrentPage: Dispatch<SetStateAction<number>>;
  currentPage: number;
  totalCount: number;
  countPerPage: number;
}

const Pagination: React.FC<Props> = ({ setCurrentPage, currentPage, totalCount, countPerPage }) => {
  const totalPage = Math.ceil(totalCount / countPerPage);
  const [start, setStart] = useState(1);

  useEffect(() => {
    if (currentPage === start + 5) setStart((prev) => prev + 5);
    if (currentPage < start) setStart((prev) => prev - 5);
  }, [currentPage, start, totalCount]);

  const handleClickPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleClickNextPage = () => {
    if (currentPage < totalPage) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="pagination mobile:sm:!mt-4">
      <div
        onClick={handleClickPrevPage}
        className={`number prev ${currentPage === 1 ? 'disabled' : ''}`}
      />
      {[...Array(totalPage - start >= 5 ? 5 : totalPage - start + 1)].map((_, idx) => (
        <div
          key={idx}
          className={`number ${currentPage === start + idx ? 'active' : ''}`}
          onClick={() => setCurrentPage(start + idx)}
        >
          {start + idx}
        </div>
      ))}
      <div
        onClick={handleClickNextPage}
        className={`number caret ${currentPage >= totalPage ? 'disabled' : ''}`}
      />
    </div>
  );
};
export default Pagination;
