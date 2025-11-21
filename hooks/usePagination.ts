import { TPaginationRes } from '@/app/api';
import { useEffect, useMemo, useState } from 'react';
import useQueryManager from './useQueryManager';

interface Props extends TPaginationRes {
  key?: string;
  searchParams?: { [key: string]: string };
}

export const usePagination = ({
  countPerPage = 10,
  currentPage = 1,
  totalCount = 10,
  searchParams = {},
  key,
}: Props) => {
  const { updateQuery } = useQueryManager();
  const [totalCountState, setTotalCountState] = useState(totalCount);
  const [curPage, setCurPage] = useState(currentPage);
  const [curTab, setCurTab] = useState(Math.ceil(curPage / 5));
  const totalPage = Math.ceil(totalCountState / countPerPage);

  const handleChangePage = (page: number) => {
    if (page === curPage) return;
    setCurPage(page);
    setCurTab(Math.ceil(page / 5));
    if (!key) return;
    updateQuery({ [key]: page.toString() });
  };

  const handlePrev = () => {
    if (!isActiveToPrevTab) return;
    handleChangePage((curTab - 1) * 5);
  };

  const handleFirst = () => {
    if (!isActiveToPrevTab) return;
    handleChangePage(1);
  };

  const handleNext = () => {
    if (!isActiveToNextTab) return;
    handleChangePage(curTab * 5 + 1);
  };

  const handleLast = () => {
    if (!isActiveToNextTab) return;
    handleChangePage(totalPage);
  };

  useEffect(() => {
    if (key && searchParams[key] && searchParams[key] !== curPage.toString()) {
      handleChangePage(+searchParams[key]);
      return;
    }
    if (key && !searchParams[key]) {
      setCurPage(1);
      setCurTab(1);
    }
  }, [searchParams]);

  const isActiveToPrevTab = useMemo(() => {
    return curTab !== 1;
  }, [curTab]);

  const isActiveToNextTab = useMemo(() => {
    return curTab !== Math.ceil(totalPage / 5);
  }, [curTab]);

  return {
    currentPage: curPage,
    currentTab: curTab,
    countPerPage,
    totalPage,
    isActiveToPrevTab,
    isActiveToNextTab,
    handlePrev,
    handleFirst,
    handleNext,
    handleLast,
    handleChangePage,
    setTotalCount: setTotalCountState,
    totalCount,
  };
};
